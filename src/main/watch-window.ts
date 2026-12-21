/**
 * Fenêtre d'ouverture d'un épisode chez Anime-Sama.
 *
 * Le site ne sait pas viser un épisode par son adresse : le numéro vit dans le
 * stockage local du navigateur. Le navigateur système ne nous laisse pas y
 * écrire — cette fenêtre-ci, si, par un préchargement qui pose la clé avant que
 * leurs scripts ne la lisent. Voir `src/preload/watch.ts`.
 *
 * C'est leur page qui s'affiche, avec leur lecteur : rien n'est extrait, rien
 * n'est contourné. La fenêtre est une fenêtre de navigation, pas un lecteur.
 *
 * Une fois la page là, la vidéo est démarrée et passée en plein écran. C'est
 * ce qu'on venait faire — et personne ne clique sur « lecture » pour le
 * plaisir de cliquer. Rien n'est garanti pour autant : certains lecteurs ne
 * créent leur `video` qu'après un geste, et aucun code ne peut le donner à
 * leur place. On renonce alors en silence, la page restant ouverte.
 *
 * Aucune intégration Node, aucun accès à nos canaux : le préchargement n'expose
 * rien et la fenêtre ne peut rien demander à l'app.
 */

import { BrowserWindow } from 'electron'
import { join } from 'node:path'
import type { Entry } from '@shared/as-sections'
import { parsePlayers, type PlayerChoice } from '@shared/as-players'
import { menuCheck, ORIGIN } from './animesama'
import { rehostAnimeSama } from '@shared/as-origin'
import { t } from '@shared/i18n'
import {
  autostart,
  enterCinema,
  exitFullscreen,
  isCinema,
  leaveCinema,
  playerSignature,
  videoFrame
} from './video-frame'

let win: BrowserWindow | null = null

/** L'adresse actuellement ouverte, pour savoir si un changement suffit. */
let openedUrl = ''

/**
 * Change d'épisode dans la page déjà ouverte.
 *
 * Leur page porte un `<select id="selectEpisodes">` dont le `onchange` appelle
 * leur propre `selectEpisode()`. Le choisir, c'est exactement le geste d'un
 * visiteur — on ne contourne rien, on actionne leur sélecteur.
 *
 * Recréer la fenêtre marchait aussi, et c'est ce qui se passait : tout le site
 * se rechargeait à chaque épisode, publicités comprises, avec le clignotement
 * que ça suppose. Rend faux si le sélecteur n'est pas là — page pas encore
 * chargée, ou mise en page changée — et l'appelant repart alors de zéro.
 */
async function switchEpisode(target: BrowserWindow, episode: number, entry: Entry | null = null): Promise<boolean> {
  // Un film ou un OAV porte son nom dans le menu, pas « Episode N ».
  const wanted = entry ? entry.name.toUpperCase() : `EPISODE ${episode}`
  const script = `(function () {
    var sel = document.getElementById('selectEpisodes')
    if (!sel || !sel.options || !sel.options.length) return false
    var want = ${JSON.stringify(wanted)}
    for (var i = 0; i < sel.options.length; i++) {
      if ((sel.options[i].textContent || '').trim().toUpperCase() === want) {
        sel.selectedIndex = i
        sel.dispatchEvent(new Event('change'))
        return true
      }
    }
    return false
  })()`

  const done: unknown = await target.webContents.executeJavaScript(script, true).catch(() => false)
  return done === true
}

/**
 * Le nombre d'épisodes de leur menu, une fois que leur script l'a rempli.
 *
 * Leur page crée ses options au chargement, d'après `episodes.js` : on
 * repasse toutes les demi-secondes, huit secondes au plus. `0` quand le menu
 * n'est jamais venu — page changée, ou fenêtre fermée entre-temps.
 */
async function menuCount(target: BrowserWindow): Promise<number> {
  for (let i = 0; i < 16; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 500))
    if (target.isDestroyed()) return 0
    const count: unknown = await target.webContents
      .executeJavaScript(
        `(function () {
          var sel = document.getElementById('selectEpisodes')
          return sel && sel.options ? sel.options.length : 0
        })()`,
        true
      )
      .catch(() => 0)
    if (typeof count === 'number' && count > 0) return count
  }
  return 0
}

/**
 * Un bandeau en haut de leur page : la saison ouverte n'a pas l'air d'être la bonne.
 *
 * Posé par-dessus, sans rien toucher de leur page, et refermable. Le texte
 * passe par `textContent` : rien de ce qu'il contient n'est interprété.
 */
function showDoubt(target: BrowserWindow, message: string): void {
  const script = `(function (text, close) {
    if (document.getElementById('animelist-doubt')) return
    var box = document.createElement('div')
    box.id = 'animelist-doubt'
    box.setAttribute('role', 'alert')
    box.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;' +
      'max-width:min(640px,92vw);padding:12px 44px 12px 16px;border-radius:12px;background:#1b1e2c;color:#fff;' +
      'font:14px/1.45 system-ui,sans-serif;border:1px solid #f0a040;box-shadow:0 10px 30px rgba(0,0,0,.55)'
    box.textContent = text
    var button = document.createElement('button')
    button.type = 'button'
    button.textContent = '×'
    button.setAttribute('aria-label', close)
    button.style.cssText = 'position:absolute;top:6px;right:10px;background:none;border:0;color:#fff;' +
      'font-size:22px;line-height:1;cursor:pointer'
    button.onclick = function () { box.remove() }
    box.appendChild(button)
    document.body.appendChild(box)
  })(${JSON.stringify(message)}, ${JSON.stringify(t('Fermer'))})`
  void target.webContents.executeJavaScript(script, true).catch(() => {})
}

/**
 * Relève leur menu, le juge contre la fiche, puis démarre la vidéo.
 *
 * Le plein écran n'est demandé que si le menu ressemble à la fiche : sur une
 * saison qui n'est pas la bonne, il cacherait le bandeau qui le dit, et la
 * vidéo partirait sur un épisode qu'on ne venait pas voir.
 */
async function inspectThenPlay(target: BrowserWindow, animeId: number | null, url: string): Promise<void> {
  const found = await menuCount(target)
  if (target.isDestroyed()) return
  const verdict = menuCheck(animeId, url, found)
  if (verdict.kind === 'ok') {
    void autostart(target, true)
    return
  }
  showDoubt(
    target,
    verdict.kind === 'long'
      ? t(
          'AnimeList : cette page compte {found} épisodes, AniList en annonce {expected}. Ce n’est peut-être pas la bonne saison : l’app la cherchera de nouveau la prochaine fois.',
          { found: verdict.found, expected: verdict.expected }
        )
      : t(
          'AnimeList : cette page ne compte que {found} épisodes, alors que {expected} sont sortis. Ce n’est peut-être pas la bonne saison : l’app la cherchera de nouveau la prochaine fois.',
          { found: verdict.found, expected: verdict.expected }
        )
  )
  void autostart(target, false)
}

/**
 * `entry` vise une entrée nommée — un film ou un OAV dans sa section — et
 * l'emporte alors sur le numéro : leur menu ne numérote pas ces entrées.
 *
 * `animeId` est la fiche qu'on ouvre : sans lui, le menu est relevé mais rien
 * n'est jugé.
 */
export async function openAnimeSamaEpisode(
  url: string,
  episode: number | null,
  entry: Entry | null = null,
  animeId: number | null = null
): Promise<boolean> {
  // Un lien gardé sous l'ancien domaine d'Anime-Sama s'ouvre sur le nouveau.
  url = rehostAnimeSama(url)
  // Une seule origine acceptée : cette fenêtre n'est pas un navigateur à tout
  // faire, et une URL venue d'ailleurs n'a rien à y faire.
  if (!url.startsWith(`${ORIGIN}/`)) return false

  // Même saison déjà à l'écran : on ne recharge pas le site pour changer de
  // numéro. C'est la différence entre un clic dans un menu et une visite
  // entière, publicités comprises.
  const aimed = entry !== null || (Number.isInteger(episode) && (episode as number) > 0)
  if (win && !win.isDestroyed() && openedUrl === url && aimed) {
    // Relevée avant le changement : c'est elle qui permettra de ne pas
    // reprendre le lecteur de l'épisode qu'on quitte.
    const before = await videoFrame(win)
    const stale = before ? playerSignature(before) : null
    // Avant de remplacer leur cadre, pas après : voir `exitFullscreen`.
    if (before?.state.full === true) await exitFullscreen(win)
    if (await switchEpisode(win, episode ?? 1, entry)) {
      win.focus()
      // Le lecteur se recharge derrière le changement : on relance dessus.
      void autostart(win, true, stale)
      return true
    }
  }

  const args = entry
    ? [`--animelist-entry=${entry.index}:${encodeURIComponent(entry.name)}`]
    : Number.isInteger(episode) && (episode as number) > 0
      ? [`--animelist-episode=${episode}`]
      : []

  // Une fenêtre à la fois : rouvrir déplace celle qui est là plutôt que d'en
  // empiler une deuxième. Le préchargement ne s'appliquant qu'au chargement,
  // l'épisode change en rechargeant l'adresse dans une fenêtre neuve.
  if (win && !win.isDestroyed()) {
    win.close()
    win = null
  }

  win = new BrowserWindow({
    width: 1180,
    height: 760,
    backgroundColor: '#05060c',
    autoHideMenuBar: true,
    title: 'Anime-Sama',
    webPreferences: {
      /**
       * Sa propre session : le site range ses cookies et son stockage à part
       * des nôtres, et aucun réglage posé sur la session par défaut ne peut
       * l'atteindre par accident — c'est ainsi que notre politique de sécurité
       * avait fini par étrangler leur page en version installée.
       */
      partition: 'persist:anime-sama',
      /**
       * Chromium refuse de démarrer une vidéo sans geste de l'utilisateur.
       * Depuis un canapé, le geste a eu lieu — sur un téléphone, à l'autre
       * bout de la pièce. Sans ça, « Regarder » ouvre la page et s'arrête là.
       */
      autoplayPolicy: 'no-user-gesture-required',
      preload: join(__dirname, '../preload/watch.js'),
      /**
       * Isolée et enfermée : c'est la page d'autrui, publicités comprises.
       *
       * Le préchargement n'a pas besoin de partager le monde du site pour
       * écrire dans son stockage : `localStorage` appartient à l'origine, pas
       * au monde JavaScript, et le site relit bien ce qu'on y a posé. Il ne lit
       * que `process.argv`, que le sandbox laisse à portée.
       */
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      additionalArguments: args
    }
  })

  /**
   * La fenêtre qui vient de naître, retenue pour elle-même.
   *
   * Les trois gestionnaires ci-dessous parlaient de `win`, la variable du
   * module — pas de la fenêtre qui les a posés. Changer de série ferme la
   * précédente puis en ouvre une neuve, et `close()` ne rend pas la main tout
   * de suite : l'événement `closed` de l'ancienne arrivait **après**
   * l'affectation de la nouvelle, et remettait `win` à `null`. La fenêtre
   * existait, l'app la croyait fermée. Le surveillant de lecture, qui sort dès
   * qu'il n'y a rien à surveiller, ne cochait plus rien et n'enchaînait plus :
   * une soirée s'arrêtait pile au premier changement de série.
   */
  const self = win

  win.on('closed', () => {
    // Seulement si c'est bien celle-ci qui est encore en poste.
    if (win !== self) return
    win = null
    openedUrl = ''
  })

  /**
   * Échap rend l'écran, puis ferme.
   *
   * Le mode cinéma agrandit la fenêtre sans passer par le plein écran de la
   * page : Chromium n'a donc plus rien à quitter, et la touche ne faisait plus
   * rien du tout. Elle reprend son rôle en deux temps — sortir de l'écran
   * plein d'abord, fermer ensuite — ce qui évite de refermer la fenêtre d'un
   * réflexe pris pour sortir du plein écran.
   */
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown' || input.key !== 'Escape') return
    const target = self
    if (target.isDestroyed()) return
    event.preventDefault()
    if (isCinema(target) || target.isFullScreen()) void leaveCinema(target)
    else target.close()
  })

  /**
   * Le bouton de plein écran du lecteur bascule le mode cinéma.
   *
   * Le laisser faire son plein écran HTML ne va pas : la vidéo n'y gagne pas un
   * pixel puisque la fenêtre est déjà agrandie, Chromium pose sa barre
   * d'information en haut, et surtout ce plein écran-là ne survit pas au
   * changement d'épisode — c'est tout le problème qu'on vient de contourner.
   *
   * Le neutraliser tout court laissait un bouton mort. Il pilote donc ce qui
   * lui ressemble le plus : notre écran plein à nous. Un appui pour y entrer,
   * un autre pour en sortir.
   */
  win.webContents.on('enter-html-full-screen', () => {
    const target = self
    if (target.isDestroyed()) return
    void (async () => {
      // Rendre la main d'abord : sans ça, la barre de Chromium s'installe.
      await exitFullscreen(target)
      if (isCinema(target)) await leaveCinema(target)
      else await enterCinema(target)
    })()
  })

  /**
   * Aucune fenêtre surgissante, et rien renvoyé au navigateur.
   *
   * Le premier clic sur le lecteur en déclenche une : c'est le modèle du site.
   * La faire suivre vers le navigateur — ce que faisait la première version —
   * revient à ouvrir soi-même la publicité qu'on vient de refuser. Tous les
   * navigateurs les bloquent par défaut ; celui-ci aussi.
   *
   * Conséquence assumée : les liens Discord et X de leur en-tête, qui passent
   * par le même mécanisme, ne s'ouvrent plus.
   */
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))

  /**
   * La fenêtre reste chez eux.
   *
   * Un clic mal placé peut emmener la page entière sur une régie publicitaire.
   * Seule la navigation de premier niveau est concernée : le lecteur vit dans
   * une iframe, dont les changements d'adresse ne passent pas par ici.
   */
  win.webContents.on('will-navigate', (event, target) => {
    if (!target.startsWith(`${ORIGIN}/`)) event.preventDefault()
  })

  openedUrl = url
  void win.loadURL(url)

  // En arrière-plan : l'appelant n'a pas à attendre qu'une vidéo apparaisse
  // pour savoir que la fenêtre s'est ouverte.
  void inspectThenPlay(win, animeId, url)
  return true
}

/**
 * La fenêtre Anime-Sama, pour qui doit la piloter. `null` si fermée.
 *
 * Seules les commandes qui s'adressent à la fenêtre elle-même — plein écran,
 * fermeture — ont un sens ici : leur lecteur vit dans une iframe d'un autre
 * domaine, hors d'atteinte.
 */
export function watchWindow(): BrowserWindow | null {
  return win && !win.isDestroyed() ? win : null
}

export function closeWatchWindow(): void {
  win?.close()
}

/**
 * **La seconde de plein écran perdue au changement est irréductible.**
 *
 * Mesuré sur leur lecteur : entre la bascule et le retour du plein écran, il
 * s'écoule 1,1 seconde. Le site remplace son cadre, l'élément agrandi disparaît
 * avec lui, Chromium quitte le plein écran, et le nouveau lecteur doit le
 * redemander une fois en place. Rien dans ce chemin ne nous appartient.
 *
 * Retenir la *fenêtre* pendant ce temps a été essayé, et abandonné : la page
 * reste bien à l'écran entier, mais le lecteur ne reprend alors plus son propre
 * plein écran — il joue en petit dans une page géante — et la touche Échap ne
 * sort plus de rien. Le remède était pire que le défaut.
 */

/**
 * Passe à un autre épisode dans la fenêtre déjà ouverte.
 *
 * Rend faux quand ce numéro n'existe pas chez eux — dernier épisode d'une
 * saison, page pas encore chargée. C'est le contrôle de disponibilité le plus
 * honnête qui soit : leur propre menu. Ouvrir une nouvelle fenêtre en cas
 * d'échec serait pire que ne rien faire, puisqu'elle tomberait sur une page
 * d'épisode inexistant.
 */
export async function playNext(episode: number): Promise<boolean> {
  const target = watchWindow()
  if (!target || !Number.isInteger(episode) || episode < 1) return false

  // Relevée avant le changement : sans elle, le premier tour de `autostart`
  // retombe sur le lecteur de l'épisode qu'on quitte, et le plein écran
  // demandé disparaît avec le cadre remplacé.
  const before = await videoFrame(target)
  const stale = before ? playerSignature(before) : null

  // Avant de remplacer leur cadre, pas après : un élément agrandi qui
  // disparaît sous Chromium laisse le plein écran coincé pour tout le monde,
  // le bouton de leur lecteur compris.
  if (before?.state.full === true) await exitFullscreen(target)

  if (!(await switchEpisode(target, episode))) return false
  void autostart(target, true, stale)
  return true
}

/**
 * Les lecteurs proposés pour l'épisode affiché, et celui qui est chargé.
 *
 * Lus dans leur menu à chaque fois plutôt que retenus : il change de longueur
 * d'un épisode à l'autre, selon ce que chaque hébergeur a mis en ligne.
 */
export async function playerChoices(): Promise<PlayerChoice | null> {
  const target = watchWindow()
  if (!target) return null

  const raw: unknown = await target.webContents
    .executeJavaScript(
      `(function () {
        var sel = document.getElementById('selectLecteurs')
        if (!sel || !sel.options) return null
        var labels = []
        for (var i = 0; i < sel.options.length; i++) labels.push(sel.options[i].textContent || '')
        return { labels: labels, current: sel.selectedIndex }
      })()`,
      true
    )
    .catch(() => null)
  return parsePlayers(raw)
}

/**
 * Change de lecteur dans la page ouverte, sur le même épisode.
 *
 * Le même geste que pour l'épisode : leur `<select id="selectLecteurs">` et son
 * `onchange`, qui recharge le cadre avec l'hébergeur choisi. Rechoisir celui
 * qui est déjà chargé le recharge, ce qui suffit parfois à débloquer une vidéo.
 *
 * `index` compte à partir de zéro, et il est vérifié entier par l'appelant
 * comme ici : il est écrit dans un script exécuté chez eux.
 */
export async function switchPlayer(index: number): Promise<boolean> {
  const target = watchWindow()
  if (!target || !Number.isInteger(index) || index < 0) return false

  // Comme pour un changement d'épisode : relevée avant, pour ne pas relancer
  // l'ancien lecteur, et le plein écran quitté avant que son cadre ne parte.
  const before = await videoFrame(target)
  const stale = before ? playerSignature(before) : null
  if (before?.state.full === true) await exitFullscreen(target)

  const done: unknown = await target.webContents
    .executeJavaScript(
      `(function () {
        var sel = document.getElementById('selectLecteurs')
        if (!sel || !sel.options || ${index} >= sel.options.length) return false
        sel.selectedIndex = ${index}
        sel.dispatchEvent(new Event('change'))
        return true
      })()`,
      true
    )
    .catch(() => false)
  if (done !== true) return false

  void autostart(target, true, stale)
  return true
}
