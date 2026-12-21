# Journal des versions

Ce fichier est la source des notes affichées dans l'app. `npm run release` en
extrait la section de la version publiée et la pose dans le corps de la release
GitHub ; l'app installée la relit au moment de la mise à jour.

Un titre de niveau deux par version, puis des rubriques `### Ajouts`,
`### Modifications`, `### Corrections`, `### Suppressions`. Une ligne par
changement, écrite pour quelqu'un qui utilise l'app, pas pour quelqu'un qui lit
le code.

## 0.13.9 — 21 décembre 2026

### Corrections

- La fiche d’une série dont AniList n’annonce pas encore le total dit « / 12? » au lieu de « / 12 », et la grille d’épisodes ajoute une case « ? » pointillée : il peut y en avoir d’autres

## 0.13.8 — 21 décembre 2026

### Corrections

- Anime-Sama a changé d’adresse et l’app suit : les épisodes s’ouvrent de nouveau sur anime-sama.tv, au lieu de tomber sur une page de transfert. Les séries déjà retrouvées passent toutes seules à la nouvelle adresse, sans nouvelle recherche

## 0.13.7 — 6 novembre 2026

### Ajouts

- La fiche dit « À jour » à côté de l’anneau de progression quand tous les épisodes sortis d’une série en cours sont cochés ; au survol, la pastille dit quand arrive le suivant
- Si Anime-Sama change son site au point que l’app ne s’y retrouve plus, une notification le dit, au lieu d’ouvrir le navigateur sans explication à chaque épisode. Le panneau caché (code Konami) a aussi sa pastille Anime-Sama
- La fenêtre de lecture vérifie que la saison ouverte est la bonne : quand leur page compte bien plus ou bien moins d’épisodes qu’AniList n’en annonce, un bandeau le signale, la vidéo ne passe pas en plein écran, et l’app cherche de nouveau la prochaine fois

### Modifications

- Les saisons d’Anime-Sama sont désormais reliées à toute la franchise d’un coup, plutôt que devinées une par une d’après le titre : l’arc du Train de l’infini de Demon Slayer, les deux parties de la saison 2 de Mushoku Tensei ou les suites sans numéro dans leur titre tombent sur la bonne page. Une saison que le site range avec la précédente ouvre le bon épisode (le second cour de Mushoku Tensei commence à leur épisode 12)
- L’anneau de progression d’une série en cours compte sur les épisodes prévus quand AniList n’annonce pas encore de total : « 4 / 12 » au lieu de 0 % et « 4 / ? »

### Corrections

- Dragon Ball Super: Beerus ouvre le remake de 2026, et non le Dragon Ball Super de 2015, y compris quand la série n’est pas dans ta bibliothèque
- Un film dont la série n’a jamais été ouverte dans l’app est de nouveau trouvé sur Anime-Sama (le premier film de Naruto restait sur une recherche)

## 0.13.6 — 1er novembre 2026

### Ajouts

- Un panneau caché pour les curieux : le code Konami (↑ ↑ ↓ ↓ ← → ← → B A), tapé hors d’un champ de saisie, ouvre une petite fenêtre avec les versions, l’état d’AniList et des autres services utilisés par l’app (une pastille verte, orange, rouge ou grise par service), les caches et de quoi les vider

### Corrections

- Anime-Sama : depuis la refonte de leur site, un clic sur un épisode ouvrait la page de la série dans le navigateur au lieu de lancer l’épisode dans l’app. Les saisons et leurs langues sont de nouveau trouvées, et les séries touchées se corrigent d’elles-mêmes à la prochaine ouverture

## 0.13.5 — 22 octobre 2026

### Ajouts

- Les épisodes qu’AniList ne titre pas reçoivent leur titre d’Anime News Network : la grille de la fiche n’affiche plus seulement « Épisode 12 » pour des séries comme NANA, Gintama ou Dragon Ball Z. Les titres sont en anglais, et rien ne s’affiche quand la série n’est pas reconnue avec certitude
- Une citation du jour sur l’accueil, tirée d’une série que tu as regardée (en anglais, d’après AnimeChan). Elle se coupe dans Réglages › Affichage
- Un clic sur la jaquette d’une fiche l’affiche en grand, le titre centré dessous

## 0.13.4 — 1er octobre 2026

### Ajouts

- L’app parle maintenant anglais, espagnol, japonais et allemand : Réglages › Affichage › Langue de l’app. Boutons, menus, pages, badges, notifications et dates suivent la langue choisie ; la fenêtre se recharge pour l’appliquer

### Corrections

- Une saison suivie de plusieurs suites les montre toutes, rangées par date de sortie : sur Dragon Ball, la bande des saisons et l’arbre de la franchise s’arrêtaient à GT, sans Super, DAIMA ni Beerus
- La fenêtre de lecture Anime-Sama est mieux isolée de l’app : la page du site n’a plus accès à son code

## 0.13.3 — 30 septembre 2026

### Ajouts

- En chantier (Réglages › Lecture, éteint par défaut) : les épisodes regardés sur ADN, FrAnime ou Anime-Sama dans Chrome, Edge, Opera ou Firefox se cochent tout seuls aux neuf dixièmes, films et OAV d’Anime-Sama compris. Quand l’épisode ne peut pas être reconnu avec certitude, l’app le dit au lieu de deviner. Crunchyroll n’est pas encore pris en charge
- En revenant dans l’app, une fenêtre montre ce qui a été coché depuis le navigateur — un clic décoche — et propose d’ajouter les séries regardées qui ne sont pas dans ta bibliothèque

### Modifications

- Les fiches s’animent : elles arrivent en sortant du flou, l’anneau de progression se remplit, la case cochée reçoit un éclat de la couleur de la série, et un squelette calqué sur la fiche s’affiche pendant le chargement. « Réduire les animations » s’y applique aussi

### Corrections

- Sur la fiche d’un film Dragon Ball, « Regarder » ouvre enfin le bon film chez Anime-Sama au lieu de laisser choisir dans leur liste

## 0.13.2 — 27 septembre 2026

### Corrections

- Un tag choisi dans Découvrir ne ramène plus que les séries qu’il décrit vraiment : « Angels » proposait Lord of Mysteries, où il n’est qu’un détail caché de la fiche
- La section « Pour toi » de Découvrir s’efface quand un tag, un genre ou un format est choisi : ses conseils ne suivaient pas le filtre

## 0.13.1 — 27 septembre 2026

### Ajouts

- Sur la fiche d’un anime, cliquer sur un tag (« Magic », « Found Family »…) ouvre Découvrir avec les séries qui le portent. Le tag s’y combine avec les genres, les formats et les onglets, et se retire d’un clic

## 0.13.0 — 27 septembre 2026

### Ajouts

- Sur le téléphone, quand tu finis une série, un écran « Série terminée » s’ouvre tout seul : la suite à regarder dans l’ordre de la franchise, puis l’arbre complet, le tout à lancer ou ajouter sans te lever. S’il n’y a plus rien après, il te propose d’autres séries de « Pour toi », avec la raison de chaque conseil

### Modifications

- Dans les statistiques, les durées se comptent en heures (156 h) plutôt qu’en jours et heures, qui se lisaient comme des jours de calendrier

### Corrections

- Au dernier épisode d’une saison — le 24ᵉ de Jujutsu Kaisen, par exemple —, le compte à rebours n’annonce plus un épisode suivant qui n’existe pas, et le bouton de l’ending passe simplement le générique. Pareil pour une série en diffusion arrivée à son dernier épisode sorti

## 0.12.0 — 26 septembre 2026

### Ajouts

- Le suivi de lecture des mangas. Sur la fiche d’un manga, « Je le lis » ou « À lire plus tard », puis le statut, le chapitre, les tomes, un favori et des notes. « +1 » compte un chapitre lu aujourd’hui ; taper un numéro rattrape une lecture ancienne sans la dater. Une relecture repart de zéro sans effacer la précédente. L’onglet « Ma lecture » range tes mangas par statut avec un « +1 » sous chaque jaquette, et les statistiques ont leur section Lecture
- Les chapitres parus, d’après MangaDex, en français et en anglais : « Ma lecture » dit combien de chapitres sortis t’attendent (« Ch. 128 · 3 à lire »), et le calendrier montre chaque sortie (« Ch. 131 · FR · EN »)
- Le calendrier montre aussi le début et la fin de parution de tes mangas, et la première diffusion d’un anime qui en est tiré
- Une notification quand un manga que tu suis finit de paraître, ou devient un anime — avec un bouton pour ajouter l’adaptation à ta liste. Réglages › Notifications › « Nouvelles des mangas suivis »
- Le bas de la barre latérale se remplit, au choix dans Réglages : « À suivre » (tes séries dont un épisode sorti t’attend), « Aujourd’hui » (les sorties du jour et du lendemain), les deux, ou tes listes perso
- Sur le téléphone, un onglet « Lecture » avec le « +1 » de chaque manga, et une recherche dans « Ma liste »
- Sur le téléphone, une série du calendrier ouvre sa fiche

### Modifications

- Dans la bibliothèque, filtrer par statut montre aussi les saisons suivantes rangées sous leur série
- Une sauvegarde et sa restauration emportent aussi ta liste de lecture

### Corrections

- Un manga dont tu avais atteint le dernier chapitre restait « En lecture » le jour où la série finissait de paraître ; il passe maintenant « Lu »

## 0.11.0 — 26 septembre 2026

### Ajouts

- Le rattrapage guidé : quand des épisodes de séries en diffusion sont sortis sans toi, l’accueil les répartit soir par soir, à ton rythme habituel, et dit le jour où tu seras à jour. La série dont le prochain épisode sort le plus tôt passe en premier, un épisode annoncé entre dans le plan le jour de sa sortie, et ce que tu as déjà vu aujourd’hui est retiré de ce soir. Dans l’accueil classique, c’est la section « Pour être à jour » ; dans le nouvel accueil, l’onglet « Rattrapage » de « Cette semaine »
- Sur le téléphone, toucher un titre dans l’arbre d’une franchise montre sa petite affiche — format, date, durée, diffusion, note, studio, genres, résumé — avec quatre boutons : Regarder, Bande-annonce, Ajouter à ma liste et Ouvrir sur le PC. Un film jamais ajouté se lance ou s’ajoute sans aller jusqu’à la souris
- Sur le téléphone, une jaquette de Découvrir ouvre sa fiche au lieu de l’ouvrir sur le PC, avec les mêmes informations et les mêmes boutons
- Sur le téléphone, la fiche d’une série de ta liste dit aussi son format, sa saison, son nombre d’épisodes, sa durée, son studio et ses genres, avec le résumé qu’on déplie d’un « Lire la suite »
- La télécommande tient bon loin du wifi : une page déjà ouverte garde ce qu’elle a vu quand le PC ne répond plus, et un bandeau dit de quelle heure datent les données. Une coche envoyée hors ligne est refusée en clair, jamais rejouée plus tard

### Corrections

- Remplacer la bibliothèque par une sauvegarde effaçait aussi ce qu’aucune copie ne contient — les dossiers d’épisodes liés aux séries, les positions de lecture, les studios et personnes suivis, les langues choisies — sans retour possible. Seul ce que la copie contient est désormais remplacé
- Dans Réglages › Sauvegarde automatique, le chemin du dossier passait sous les boutons quand il était long
- Allumer la télécommande alors qu’une autre fenêtre AnimeList l’a déjà allumée affichait « listen EADDRINUSE » ; le message dit maintenant ce qu’il se passe
- Un essai ntfy raté affichait « fetch failed » ; il dit maintenant de vérifier l’adresse du serveur et la connexion
- Sur un téléphone étroit, la frise d’une longue série faisait déborder sa carte et glisser la page de côté

## 0.10.0 — 26 septembre 2026

### Ajouts

- Restaurer une sauvegarde automatique en voyant d’abord ce qui change : Réglages › Sauvegarde automatique › Restaurer… liste les copies du dossier. Choisis une date, puis « Fusionner » ou « Remplacer », et l’aperçu dit quelles séries reviennent, lesquelles changent de statut ou disparaissent, et combien d’épisodes vus sont gagnés ou perdus. Ta bibliothèque actuelle est copiée juste avant, pour pouvoir revenir en arrière
- Les notifications sur le téléphone. Le calendrier .ics de la télécommande porte désormais une alarme par épisode, au même moment que les notifications du PC : l’agenda du téléphone sonne même PC éteint (sur iPhone, décoche « Retirer les alarmes » en t’abonnant). Et, si tu l’allumes dans Réglages › Notifications, l’app gratuite ntfy reçoit chaque épisode à sa sortie : un QR code pour s’abonner, un bouton d’essai. Éteint par défaut, parce que le titre de la série passe alors par le serveur ntfy choisi. Seules les séries que tu suis et que tu n’as pas mises en silence sonnent
- Changer le statut d’une série depuis le téléphone : mettre en pause, abandonner, reprendre, sans se lever. « Terminé » reste refusé tant que la série est en diffusion, comme sur le PC

### Modifications

- La télécommande a été refaite pour tous les écrans. Sur un téléphone, une colonne et les onglets sous le pouce ; sur une tablette, les onglets passent sur le côté ; sur un ordinateur, la fiche d’une série et le lecteur s’ouvrent à droite sans quitter la liste ; sur une TV, le texte grandit et les flèches de la télécommande vont d’un bouton à l’autre. Chaque série porte sa frise d’épisodes dans la couleur de sa jaquette — vu, sorti sans toi, à venir, le suivant —, l’accueil coche et lance d’un geste, et le calendrier se range en colonnes par jour
- Les pannes d’AniList se rattrapent toutes seules. L’app vérifie de plus en plus rarement si le service est revenu, puis remet à jour les pages restées périmées et prévient des épisodes sortis entre-temps. Le témoin de la barre de titre dit depuis quand datent les données affichées et combien de pages se rattraperont, et un clic dessus réessaie tout de suite ; Découvrir et la fiche d’une série disent de quand date la version montrée hors ligne

## 0.9.3 — 25 septembre 2026

### Ajouts

- L'arbre d'une franchise, sur le téléphone : ouvre une série depuis la télécommande, touche « Franchise », et tout ce qui pousse autour se déplie — les saisons, les films, les OVA, les spin-off, les résumés, avec ce que tu as vu de chacun. Le PC accroche les branches à droite d'un rail ; sur un téléphone il n'y a pas de droite, alors les saisons s'empilent et ce qui pousse sur l'une se range dessous, en retrait. Toucher un titre l'ouvre sur le PC, y compris un film que tu ne suis pas — c'est justement l'intérêt de regarder un arbre

### Modifications

- L'arbre d'une franchise s'affiche instantanément au lieu de se faire attendre. Sa structure est désormais gardée d'une fois sur l'autre : Shingeki no Kyojin demandait vingt-deux secondes à chaque redémarrage, il en demande un centième. Passé une demi-journée, l'arbre est servi tel quel et part se relire en arrière-plan, si bien que la saison qui vient d'être annoncée apparaît à la visite suivante. Ce que tu as vu, lui, est toujours recalculé : ce sont les chiffres du moment, jamais ceux d'une ancienne visite

## 0.9.2 — 25 septembre 2026

### Corrections

- Depuis le téléphone, toucher une jaquette dans Découvrir ouvre bien sa fiche sur le PC. La télécommande répondait « Série inconnue » sur tous les titres qui n'étaient pas déjà dans la bibliothèque — elle exigeait la série en cache alors qu'elle n'a besoin que de son numéro, la fenêtre sachant très bien aller chercher une série jamais ouverte. Le refus tombait donc au hasard de ce qui traînait déjà dans la liste

## 0.9.1 — 24 septembre 2026

### Corrections

- « Terminé » ne se coche plus sur une série qui n'a pas fini de sortir. Tomb Raider King diffuse encore — son douzième épisode est annoncé — et le statut se posait quand même, alors que cocher un épisode à venir était refusé depuis longtemps : la règle n'existait que d'un côté. Le bouton est éteint tant que la série paraît, et dit pourquoi au survol. Une série annulée compte comme finie, le dernier épisode diffusé il y a trois heures aussi, et une série déjà marquée terminée n'est jamais enfermée — la règle interdit d'y entrer, pas d'en sortir
- Un badge gagné reste gagné. Décocher un épisode éteignait une médaille obtenue des semaines plus tôt, alors que sa date restait inscrite au registre : le mur et le registre se contredisaient à l'écran. Un badge est désormais acquis dès que sa condition a été remplie une fois, et la barre de progression continue de dire où tu en es tant qu'il n'est pas tombé

## 0.9.0 — 24 septembre 2026

### Ajouts

- Une sauvegarde automatique, dans un dossier que tu choisis : une copie datée de toute ta bibliothèque au démarrage, une par jour au plus, et une rotation qui garde les sept dernières plus une par mois. Jusqu'ici la seule copie du registre vivait à côté du fichier qu'elle protège — ça sauve d'une écriture ratée, pas d'un disque perdu. Le fichier écrit est celui d'« Exporter », donc « Restaurer une sauvegarde » sait déjà le relire. Réglages › Mes données, avec la date de la dernière copie
- Un calendrier pour ton téléphone : la télécommande sert désormais tes prochaines diffusions au format des agendas (.ics). L'agenda de l'iPhone s'y abonne une fois, et les sorties de la semaine arrivent toutes seules. L'adresse et son QR code sont sous la télécommande dans les réglages, et la page du téléphone porte un lien au bas de son calendrier. Rien ne sort du réseau local : c'est ton téléphone qui vient chercher le fichier
- Le tri de la saison passe au nouveau design : des cartes quand il s'agit de trancher — affiche, « Je regarde », « Plus tard », et « pas pour moi » au coin — et des lignes avec leur frise d'épisodes pour celles que tu suis déjà
- « Laissées en plan », sur l'accueil : les séries mises en pause et oubliées depuis plus de deux mois. « Dort depuis 7 mois · il reste 12 épisodes », avec de quoi reprendre ou abandonner pour de bon. Quand tout est vu, c'est « Terminée » qui est proposé. Le but n'est pas de faire reprendre, c'est de refermer
- La recherche de la bibliothèque tolère les abréviations, les mots dans le désordre et les fautes de frappe : « jjk » trouve Jujutsu Kaisen, « kaisen jujutsu » aussi, et « jujutsu kaisan » ne renvoie plus une page vide. Les réponses franches passent devant les approximatives
- Des surnoms, donnés depuis la fiche d'une série : « jjk », « le truc des sorciers ». Ce que la recherche ne peut pas deviner, tu peux le lui dire, et ces noms-là passent avant tout le reste
- Le téléphone montre enfin ton retard : la télécommande s'ouvre sur « À rattraper », du plus gros retard au plus petit, et chaque jaquette porte le nombre d'épisodes sortis sans toi. Un seul épisode en attente n'est pas un retard : c'est le cours normal d'une série qu'on suit
- Le journal s'exporte, en Markdown ou en CSV : toute l'année ou une seule. Le Markdown se lit tel quel — un titre par journée, une ligne par épisode, tes notes citées dessous — et le CSV s'ouvre dans un tableur pour compter autre chose que ce que l'app compte

### Modifications

- Les Réglages changent de visage, et pour de bon : onze cartes de verre empilées, toutes de la même importance, deviennent des chapitres — un titre qu'on lit de loin, une phrase par réglage, et un sommaire qui marque vraiment la section qu'on lit. C'était la page la plus datée de l'app pendant que tout le reste changeait
- Le calendrier du téléphone va par jours : le jour s'annonce une fois, et ce qui tombe le même soir se voit d'un coup. Il répétait « jeudi » sur chaque ligne

## 0.8.4 — 24 septembre 2026

### Modifications

- L'installation change de visage. Fini l'assistant gris hérité de Windows 2000, son bandeau vide et sa file de « Précédent / Suivant » : trois écrans sombres aux couleurs de l'app. Le premier montre le dossier d'installation, qu'on peut changer, et un bouton « Installer » ; le deuxième une barre de progression teintée ; le dernier propose de lancer AnimeList. Les boutons s'éclairent au passage de la souris, leurs coins sont arrondis, la barre de titre est sombre
- L'installation ne demande plus pour qui installer : elle se fait dans votre compte Windows, sans droits administrateur. C'était déjà le cas en pratique, la question restait posée pour rien
- La mise à jour automatique n'est pas touchée : elle passe par le même installeur, en silence, comme avant

## 0.8.3 — 23 septembre 2026

### Ajouts

- Un badge obtenu s'annonce au moment où il tombe, et non plus quand on pense à ouvrir les statistiques : la médaille paraît au centre de l'écran, son nom dessous, des auréoles tournent autour et trois notes l'accompagnent. Le reste de la page s'assombrit le temps de l'annonce sans rien bloquer — on continue de cocher derrière. Chaque thème l'habille à sa façon : un tampon d'encre dans le Carnet, un relevé d'instrument dans le Cockpit, une vignette imprimée dans Magazine, un cadre qui tourne dans Terminal
- Le curseur posé sur un badge donne sa date d'obtention. Ceux gagnés avant cette version n'en ont pas : ils le disent plutôt que d'inventer un jour
- La télécommande sait changer de lecteur chez Anime-Sama. Leur page en propose plusieurs pour un même épisode et conseille d'en changer quand la vidéo ne vient pas : la rangée « Lecteur 1 2 3 » le fait depuis le canapé, sur le même épisode. Retoucher celui qui est déjà chargé le recharge, ce qui suffit parfois
- La télécommande peut passer les génériques tout seul pour la soirée. La case part cochée comme dans les réglages ; la changer là ne les touche pas et ne vaut que jusqu'à la fermeture du lecteur

## 0.8.2 — 20 septembre 2026

### Ajouts

- La télécommande relaie le bouton « Passer l'intro » du lecteur : quand il apparaît sur l'écran du PC, il apparaît sur le téléphone, avec le texte exact qui est écrit dessus. Le presser depuis le canapé presse le vrai bouton. Rien n'est relayé de ce qui saute une publicité
- Un bouton « Épisode 7 » sur le téléphone quand l'épisode en cours arrive à 92 % : le générique de fin est engagé, la suite part d'un pouce. C'est une proposition, pas l'enchaînement automatique des réglages — rien ne se lance sans le clic, et rien n'est proposé après le dernier épisode d'une série
- Le mot de passe de la télécommande peut être choisi, dans Réglages → Télécommande. Laissé vide, il reste tiré au hasard à chaque allumage, ce qui est le plus sûr mais oblige à rescanner le QR code ; rempli, le lien ne change plus et se met en favori sur le téléphone. Huit caractères au moins, et seulement ce qu'une adresse transporte tel quel

## 0.8.1 — 20 septembre 2026

### Ajouts

- Une page « Journal », dans le menu et sous `Ctrl+7` : tout ce que tu as regardé, à sa date, groupé par journée. Les ressentis et les notes que tu écrivais depuis la fiche d'une série s'y relisent enfin sans avoir à se souvenir de quelle série il s'agissait. La recherche porte sur le texte de tes notes autant que sur les titres, on filtre sur les seuls épisodes annotés ou mis de côté, et un clic sur une ligne rouvre l'épisode pour corriger sa date, sa durée ou ce qu'on en avait dit
- Le journal a sa version du nouveau design : journées annoncées en toutes lettres, visionnages en lignes plutôt qu'en cartes

### Modifications

- Le journal laisse les lignes importées en dehors : elles portent la date du pointage dans l'app d'origine, pas celle du visionnage, et les ranger par journée inventait des soirées de plusieurs centaines d'épisodes. Les statistiques par jour les ignorent déjà pour la même raison. Une phrase le dit quand il y en a, et corriger la date d'une ligne depuis sa fiche la fait entrer dans le journal
- Réglages passe de `Ctrl+7` à `Ctrl+8`, le journal prenant sa place dans le menu

## 0.8.0 — 20 septembre 2026

### Ajouts

- Un bouton « Suivant » dans la barre de titre, et `Alt+→` : après un « Retour », on retrouve la page qu'on venait de quitter. Les boutons latéraux de la souris font précédent et suivant, comme dans un navigateur
- `Ctrl+1` à `Ctrl+7` pour aller droit à une page du menu. Le raccourci est rappelé dans l'infobulle de chaque entrée et dans l'aide des raccourcis
- Les notifications proposent « Annuler » : cocher plusieurs épisodes d'un coup, effacer une progression, ou changer le statut, les favoris et les épisodes de toute une sélection se défont d'un clic. C'est ce que faisait déjà `Ctrl+Z`, mais sans avoir à le connaître
- Un champ de recherche en tête des Réglages, et un sommaire à gauche qui suit la lecture. `Ctrl+K` trouve aussi les sections des réglages : tape « discord » ou « sauvegarde » et tu arrives sur la bonne carte
- La notification « Épisode N disponible » porte un bouton « Marquer vu » : un épisode regardé ailleurs se coche sans ouvrir l'app
- Un clic droit sur l'icône de la barre des tâches propose « Vu : Série — ép. N » pour les séries en cours dont l'épisode est sorti. Comme partout, un épisode pas encore diffusé ne se coche pas
- Quand une coche rattrape la diffusion, l'app dit quand arrive le prochain épisode et si elle préviendra
- La fenêtre de fin de série propose de la noter, tant que l'avis est frais. Elle s'ouvre désormais pour ça même quand il n'y a aucune suite à proposer, et reste muette quand la série est déjà notée
- Un témoin dans la barre de titre quand le catalogue ne suit pas : « Hors ligne », « AniList en pause » ou « AniList ralentit », avec le temps restant. Invisible le reste du temps, et son infobulle rappelle que la bibliothèque, les épisodes et les statistiques restent là
- Une page « Saison en cours » pour faire le tri en début de saison : chaque série a sa case — à trier, suivie, prévue, écartée. « Je regarde » et « Plus tard » l'ajoutent à la bibliothèque, « Pas pour moi » l'écarte sans rien y mettre. Depuis l'onglet « Cette saison » de Découvrir, ou depuis `Ctrl+K`

### Modifications

- Revenir sur une page la retrouve là où on l'avait laissée, au lieu de repartir du haut
- L'onglet, le tri, la recherche et le genre de la bibliothèque survivent à un aller-retour vers une fiche. Ils repartent à zéro au prochain lancement

## 0.7.0 — 19 septembre 2026

### Ajouts

- Un nouveau design pour toute l'app, à essayer dans Réglages › Apparence › « Nouveau design ». Une fois allumé, chaque page a son propre interrupteur : tu gardes l'ancienne forme là où tu la préfères
- Une frise d'épisodes, un trait par épisode : ceux que tu as vus, le suivant, ceux sortis sans toi et ceux pas encore diffusés
- Accueil : une phrase qui dit combien d'épisodes t'attendent, une file « À regarder » avec un bouton pour cocher l'épisode suivant, et ta semaine de diffusion jour par jour
- Bibliothèque : onglets par statut et une ligne par série avec sa frise ; les affiches restent à un clic
- Calendrier : une grille de programmes, matin, après-midi, soirée et nuit, avec le moment présent en surbrillance
- Découvrir : une grande barre de recherche, et chaque recommandation dit pourquoi elle t'est proposée
- Manga : on choisit d'abord manga, manhwa ou manhua, avec ce que ça change pour la lecture
- Statistiques : ton visionnage raconté en phrases, et les badges en liste, les plus proches d'abord
- Fiche d'un anime : la frise dans l'en-tête, les épisodes en premier et un sommaire qui suit ta lecture
- Studio, personnage et doubleur : ce que tu as déjà vu d'abord, avec le rôle tenu

## 0.6.2 — 19 septembre 2026

### Modifications

- L'app s'ouvre plus vite : les expériences (Streaming, Console, Magazine, Cockpit, Carnet) ne se chargent plus qu'au moment où tu en choisis une, et les polices sont plus légères
- Composants de l'app mis à jour, dont un correctif de sécurité

## 0.6.1 — 16 septembre 2026

### Corrections

- Dans les thèmes Console, Magazine et Cockpit, l'arbre de la franchise s'ouvrait en haut de la page au lieu du centre de l'écran — il fallait remonter pour le voir — et restait invisible dans Cockpit. Toutes les fenêtres de l'app s'ouvrent désormais au bon endroit, quel que soit le thème
- Le lecteur vidéo occupe de nouveau tout l'écran dans ces mêmes thèmes

## 0.6.0 — 15 septembre 2026

### Ajouts

- Onze nouveaux thèmes dans les Réglages : Indigo, OLED, Manga, Arcade, Cyberpunk, Kawaii, Liquid Glass, Bento, Aurore, Ardoise et Carbon. Chacun a ses couleurs, ses polices et, pour la plupart, un effet animé : trait de lumière autour de la une, étoiles filantes, trame de points, grille qui clignote, bulles, reflet d'or, rideaux de lumière…
- Cinq « expériences », rangées à part dans les Réglages, qui refont l'app entière et pas seulement ses couleurs : Streaming, Console, Magazine, Cockpit et Carnet. Chacune a son propre menu, son accueil, sa bibliothèque, ses statistiques, son calendrier, ses pages Découvrir et Manga, sa fiche d'anime et ses transitions entre les pages
- Dans les expériences, les badges ont leur propre page : médailles pour Streaming, trophées pour Console, palmarès pour Magazine, décorations pour Cockpit, album d'autocollants pour Carnet
- L'arbre de la franchise prend l'apparence de l'expérience choisie

### Modifications

- Chaque thème arrive avec sa couleur d'accent, que tu peux toujours changer ; un bouton « Couleur du thème » la rétablit
- L'arbre de la franchise se construit bien plus vite quand rien n'est encore en cache

### Corrections

- Les étoiles vides de « Ma note » redeviennent visibles sur les thèmes clairs

## 0.5.11 — 13 septembre 2026

### Ajouts

- Quand tu finis une série, une fenêtre propose la suite en suivant l'arbre de la franchise : saison suivante, films, OVA et spin-off pas encore vus, jusqu'à huit, rangés par date de sortie. Chaque type a sa couleur — ambre pour les films, cyan pour les OVA, magenta pour les spin-off — et la saison suivante n'est jamais écartée faute de place. Les résumés ne sont pas proposés
- Les films et les OAV s'ouvrent chez Anime-Sama dans leur propre section, directement sur le bon titre, même quand ils ne sont pas dans ta bibliothèque. Les films titrés en français chez eux (« La Légende de la pierre de Guelel ») sont retrouvés par leur ordre de sortie
- Un encadré jaune sous le bouton Anime-Sama rappelle que leur lecteur peut ouvrir un mauvais épisode, film ou saison : leur site n'a pas d'adresse par épisode

### Corrections

- Un film ou un OAV ouvrait la saison 1 de sa série chez Anime-Sama
- Un film absent d'Anime-Sama lançait un autre film dans le lecteur, et l'aurait coché comme vu. Il ouvre maintenant leur liste dans le navigateur, sans rien lancer ni cocher
- Les films de Naruto Shippuden ouvraient tous le même film
- Un film coché depuis l'arbre des franchises passe « terminé » au lieu de proposer « Marquer l'épisode 2 »
- Une série retirée de la bibliothèque reprend sa couleur par défaut dans l'arbre des franchises
- L'arbre des franchises prévient quand le catalogue n'a pas répondu, au lieu de mener à une page d'erreur

## 0.5.10 — 9 septembre 2026

### Ajouts

- Une ouverture au lancement : la marque se trace, son nom monte, un halo respire une fois et de la poussière flotte autour, puis l'écran s'écarte. Elle suit l'accent choisi dans les réglages, donc elle change de couleur avec le reste de l'app. Un clic ou une touche l'abrège, elle ne joue qu'une fois par lancement, et elle ne retarde rien — l'app se charge derrière. « Réduire le mouvement » la remplace par une présentation immobile, trois fois plus courte

## 0.5.9 — 8 septembre 2026

### Ajouts

- Deux écrans de plus sur le téléphone. « Calendrier » dit ce qui sort pour toi dans les deux semaines, parmi les séries que tu suis. « Stats » résume la bibliothèque : épisodes vus, temps passé, séries finies, ces sept jours, et tes genres les plus regardés

### Modifications

- L'accueil et « Ma liste » du téléphone montrent une grille de jaquettes, comme la bibliothèque de l'app, et les actions s'ouvrent au toucher d'une série. Chaque série était jusqu'ici un pavé de cinq boutons : sur cent séries, un mur où plus rien ne se distinguait

### Corrections

- La page du téléphone tient dans une colonne au lieu de s'étirer sur toute la largeur d'un écran de bureau, où chaque bouton prenait un tiers de l'écran
- La barre d'onglets ne déborde plus depuis qu'elle en compte cinq, et les cases de la grille d'épisodes ne se chevauchent plus : toutes héritaient d'une largeur minimale prévue pour des boutons d'action
- Les genres, sur l'écran des statistiques, passent à la ligne au lieu d'être coupés par le bord de l'écran
- Le message de panne du catalogue ne se répète plus (« AniList : Le catalogue AniList est indisponible »)

## 0.5.8 — 7 septembre 2026

### Ajouts

- Choisis la langue chez Anime-Sama : deux pastilles VO et VF sur la fiche, les mêmes que sur leur page, quand la saison existe dans les deux. Le choix est retenu pour cette série et vaut partout — la grille d'épisodes, la télécommande, l'enchaînement automatique. Jusqu'ici l'app s'arrêtait à la première langue trouvée, si bien que la VF était injoignable dès que la VO existait, c'est-à-dire presque toujours

## 0.5.7 — 7 septembre 2026

### Ajouts

- **WIP** — Un bouton dans le coin du lecteur pour passer l'opening et le générique de fin. Quand le générique de fin termine l'épisode, il annonce l'épisode suivant et y va directement, sans compte à rebours. Les minutages viennent d'AniSkip, une base tenue par des bénévoles : neuf séries sur dix en ont un, rien ne s'affiche pour les autres. Le saut automatique existe dans Réglages → Lecture, éteint volontairement — un contributeur peut se tromper d'étiquette, et sur l'épisode 1 de Naruto le prologue narré est donné pour un générique. En chantier, donc, et signalé comme tel dans les réglages

### Modifications

- L'app regarde où en est la lecture toutes les trois secondes au lieu de cinq. Ce battement ne servait qu'à cocher l'épisode fini, où le retard ne se voyait pas ; il remplit maintenant la case de l'épisode en cours et fait apparaître le bouton d'un générique

## 0.5.6 — 7 septembre 2026

### Ajouts

- La case de l'épisode en cours de lecture se remplit à mesure que tu avances dedans, et bascule en case cochée aux neuf dixièmes. Le remplissage et la coche partagent la même mesure, si bien qu'ils ne peuvent pas se contredire, et le remplissage continue de fonctionner quand la coche automatique est éteinte — ce sont deux choses différentes

## 0.5.5 — 7 septembre 2026

### Ajouts

- L'arbre d'une franchise, depuis la fiche d'une série : les saisons en tronc, et accrochés à chacune les films, OVA, spin-off, versions alternatives et résumés, avec ton avancement sur chaque branche. Sur Naruto, il révèle dix-sept films et OVA que la bande des saisons ne montrait pas. Il ne demande rien de plus à AniList — tout sort de ce que la fiche ramène déjà — et reste consultable quand leur catalogue ne répond pas

### Corrections

- La section Épisodes n'affiche plus un titre, un décompte, puis un trou quand le catalogue est injoignable : elle dit ce qui s'est passé et rappelle que la progression n'est pas concernée
- Le message d'indisponibilité du catalogue tient désormais dans la colonne étroite d'une fiche au lieu de s'y dérouler sur dix lignes

## 0.5.4 — 6 septembre 2026

### Corrections

- Quand le catalogue AniList est indisponible, l'app le dit en français et précise ce qui marche encore : la bibliothèque, les épisodes et les statistiques ne touchent jamais au réseau. Elle affichait jusqu'ici un message technique venu des entrailles d'Electron. AniList a désactivé son API publique le 6 septembre, ce qui rendait la panne très visible
- Une panne générale du catalogue met les appels en pause un quart d'heure au lieu de faire clignoter la même erreur sur chaque page, à chaque veille de diffusion et à chaque balayage de suites. Tout ce que l'app sait déjà reste servi depuis son cache, et elle repart d'elle-même dès que le service revient
- Les messages d'erreur ne portent plus le nom de la méthode interne qui a échoué, où qu'ils s'affichent

## 0.5.3 — 6 septembre 2026

### Modifications

- La Soirée anime enchaîne vraiment sa liste : à la fin d'un épisode elle passe au suivant, change de série quand la première est épuisée, et se ferme au bout après un carton « Soirée terminée ». Elle ne se contentait plus que d'ouvrir le premier épisode. « Annuler » pendant le compte à rebours arrête la soirée entière, et ouvrir autre chose à la main lui rend simplement la main sans rien fermer
- La liste affichée ne bouge plus une fois la soirée lancée : les épisodes vus s'y cochent, mais rien ne s'y ajoute. Elle se recomposait à chaque coche et finissait par proposer des épisodes que personne n'allait regarder

### Corrections

- L'app ne perd plus la fenêtre de lecture en changeant de série. La fenêtre neuve était aussitôt oubliée par la fermeture de l'ancienne, si bien que plus rien ne se cochait et que rien ne s'enchaînait — une soirée s'arrêtait pile au premier changement de série. Le défaut touchait déjà l'ouverture d'une autre série depuis une fiche

## 0.5.2 — 6 septembre 2026

### Ajouts

- Un mode « Soirée anime » sur l'accueil : dis si tu as trente minutes, une heure, deux heures — ou que tu n'en sais rien — et l'app compose la suite avec ce qui est regardable tout de suite. Chaque épisode dit pourquoi il est là : tu y étais, en retard, jamais commencée
- « Aucune idée » n'est pas un tirage au sort : c'est la durée médiane de tes journées de visionnage, lue dans ton propre historique. La médiane et non la moyenne, sans quoi un week-end de douze heures déciderait de tes mardis
- « Autre idée » propose une autre soirée pour la même durée, et se grise quand plus rien ne rentre. Une croix écarte une série, et l'app recompose sans elle

## 0.5.1 — 6 septembre 2026

### Corrections

- Recocher un épisode ne le redate plus d'aujourd'hui. Décocher par erreur puis rétablir faisait remonter dans « Ces 7 jours » des épisodes vus des semaines plus tôt : le compteur mesurait les corrections au lieu du visionnage. La ligne décochée est mise de côté et revient telle quelle — sa date, sa durée, sa note. Passé un an, un retour est traité comme un vrai second visionnage et prend la date du jour
- La grille d'épisodes ne saute plus quand on promène le curseur dessus. Le texte de droite passait à la ligne ou non selon sa longueur, et l'en-tête changeait de hauteur à chaque survol — d'autant plus visible sur une série de cent cinquante épisodes

## 0.5.0 — 5 septembre 2026

### Ajouts

- Un épisode regardé sur Anime-Sama se coche tout seul aux neuf dixièmes de la lecture : ce qui reste après, c'est le générique de fin. Un épisode pas encore diffusé n'est jamais coché
- L'épisode suivant s'enchaîne à la fin du précédent, dans la fenêtre déjà ouverte, après huit secondes qu'un bouton « Annuler » suffit à interrompre. Une pause volontaire dans le générique n'enchaîne rien, et une saison finie s'arrête d'elle-même
- Les deux se coupent séparément dans Réglages → Lecture

### Modifications

- Le plein écran ne se coupe plus entre deux épisodes. L'app n'en demande plus à la page — celui-là ne survivait pas au changement d'épisode, d'où la seconde de retour au bureau à chaque fois : elle agrandit la fenêtre et étale le lecteur sur tout l'écran. L'en-tête du site est masqué pendant la lecture, Échap rend l'écran puis ferme, et le bouton du lecteur bascule ce même écran plein

## 0.4.0 — 5 septembre 2026

### Ajouts

- Ton profil Discord peut annoncer ce que tu regardes : la série, l'épisode, la jaquette et le temps qu'il reste, le compte à rebours s'arrêtant quand tu mets en pause. Éteint par défaut — c'est la seule chose de l'app qui sorte du PC de sa propre initiative — et un mode discret annonce « Un anime » sans rien d'autre. Le lecteur intégré comme celui d'Anime-Sama sont reconnus
- Une télécommande pour le téléphone : un QR code dans les réglages, et le téléphone pilote ce qui joue sur le PC — lecture, pause, volume, plein écran, épisode suivant — en plus de l'accueil, de la bibliothèque et de « Découvrir ». Elle pilote aussi le lecteur d'Anime-Sama, pas seulement celui de l'app
- « C'est quoi, cet anime ? » a maintenant une réponse : colle ou dépose une capture d'écran, et l'app rend la série, l'épisode et la seconde exacte, vignette à l'appui. Quand l'image ne ressemble à rien de connu, elle le dit au lieu d'affirmer n'importe quoi
- Importer une liste AniList ou Kitsu depuis un simple pseudo, sans compte, sans clé et sans fichier à exporter à la main
- L'app s'intègre à Windows : un clic droit sur son icône dans la barre des tâches propose la série en cours, les touches multimédia du clavier pilotent le lecteur pendant qu'un épisode est ouvert, et un mini-lecteur reste visible au-dessus des autres fenêtres
- Les résumés et les titres d'épisodes sont traduits en français quand AniList ne les publie qu'en anglais

### Modifications

- Le plein écran agrandit la vidéo, pas la fenêtre, et garde les commandes visibles : barre de progression, volume, réglages et minuteur restent à portée. Un épisode lancé depuis une fiche démarre directement ainsi
- Changer d'épisode sur Anime-Sama ne recharge plus toute la page
- Les listes s'affichaient parfois longtemps après leur squelette : « Pour toi » réclamait six pages de catalogue dans la file réservée à ce que tu attends à l'écran, et passait devant la page réellement regardée

### Corrections

- Un épisode diffusé depuis quelques heures restait verrouillé : l'app attendait qu'AniList avance son calendrier, ce qui arrive parfois bien après la diffusion. C'est l'heure annoncée qui fait foi maintenant
- La télécommande proposait « Vu » sur un épisode pas encore sorti, et l'écrivait — la fenêtre s'en gardait déjà, la règle vaut désormais pour les deux
- La page de la télécommande restait sur « Chargement… »

## 0.3.18 — 2 septembre 2026

### Ajouts

- Un épisode ouvert depuis l'app reprend là où tu l'avais laissé. La position est retenue pendant la lecture et à la fermeture, et la ligne du fichier affiche « reprendre à 12:34 » avec son avancement. Elle est oubliée dès que l'épisode est coché
- Tu peux suivre un studio ou un doubleur depuis sa page. Leurs nouvelles sorties te sont annoncées et remontent sur l'accueil, dans « Chez ceux que tu suis ». Poser un suivi ne dit rien de ce qui existe déjà : seul ce qui arrive après compte
- Manga, manhwa et manhua sont distingués dans le catalogue — AniList les mélange sous un seul mot, alors que sept des huit titres en tendance sont coréens. L'origine paraît sur chaque carte et en tête de chaque fiche, et trois onglets permettent de n'en voir qu'un à la fois
- Un bouton « Retour » sur la fiche d'un anime, y compris quand elle n'a pas réussi à charger — c'était le seul écran sans autre issue qu'un message d'erreur

### Modifications

- « Pour toi » ne se contente plus de reprendre les votes de la communauté : les séries sont classées d'après ce que tu regardes et ce que tu notes, et chaque carte dit pourquoi elle est là. Tant que tu n'as rien noté, le classement suit ce que tu regardes le plus, et l'annonce plutôt que de faire semblant de lire des notes

### Corrections

- La fiche d'un anime intitulait sa source « Le manga » même quand c'en était un autre : sous Solo Leveling, tiré d'un manhwa coréen, c'était faux. Le titre suit maintenant le pays d'origine

## 0.3.17 — 2 septembre 2026

### Modifications

- Le catalogue manga s'arrêtait aux trente premiers titres, sur les trois onglets comme dans la recherche : il se déroule maintenant tout seul en descendant, comme « Découvrir » et les pages de studio

## 0.3.16 — 2 septembre 2026

### Corrections

- « Regarder » ouvrait parfois une saison qui n'existe pas, sur une page vide : un chiffre appartenant au nom de la série — « Kaiju No. 8 » — était compté comme un numéro de saison, et le site répondait à cette adresse sans rien avoir à y montrer. Les liens déjà mémorisés sont refaits

## 0.3.15 — 1er septembre 2026

### Corrections

- Une série cochée jusqu'au bout restait parfois « en cours » pour toujours, proposée dans « Continuer » alors qu'elle était finie : son statut est désormais revu dès que le nombre d'épisodes est connu, et les fiches déjà dans cet état sont rattrapées au lancement, à la date de leur dernier épisode vu
- Sur les cartes de « Continuer », « x / y épisodes » passait à la ligne quand un compte à rebours l'accompagnait, et chassait la barre de progression hors de la carte

## 0.3.14 — 1er septembre 2026

### Ajouts

- `Ctrl+Z` annule la dernière coche : cocher, cocher jusque-là, réinitialiser une progression
- Un bouton « Au hasard » sur « À rattraper », pour les soirs où choisir est déjà un effort
- Marquer un épisode « à revoir » depuis son éditeur : il se retrouve sur l'accueil, et sa case porte une pastille
- Un bilan de santé de la bibliothèque dans les Réglages : fiches manquantes, visionnages orphelins, épisodes au-delà du total, doublons, fichiers résiduels — avec de quoi nettoyer ce qui peut l'être
- Une frise dans les statistiques : chaque mois de visionnage, avec les séries qui l'ont occupé
- Les personnages et leurs doubleurs sont cliquables : leur page rassemble tout ce qu'AniList leur connaît, en signalant ce que tu as déjà
- « Ton année » dans les statistiques : une carte à enregistrer en image, avec le temps, les épisodes et les affiches de l'année
- Un onglet Manga : le catalogue AniList, en lecture seule

## 0.3.13 — 1er septembre 2026

### Ajouts

- Une aide des raccourcis dans l'app, ouverte par `?` ou depuis les Réglages : clavier et souris, y compris les gestes qu'on ne devine pas seul comme le clic droit sur un épisode
- « Ce qu'il te reste » dans les statistiques : les heures en cours, celles en pile, et une estimation en jours à ton rythme réel
- La fiche d'un anime dit combien d'épisodes il reste et le temps que ça représente
- « Pour toi » sur la page Découvrir : ce qu'AniList conseille à partir de ce que tu as aimé, moins ce que tu suis déjà, avec la série qui a mené jusqu'à chaque suggestion
- La vignette d'un épisode s'affiche quand on l'ouvre depuis la grille

## 0.3.12 — 1er septembre 2026

### Corrections

- Le lecteur de fichiers locaux ne se fermait pas : ses boutons tombaient dans la bande de déplacement de la fenêtre, qui capture la souris avant eux
- Cliquer à côté de la vidéo ferme le lecteur, comme on s'y attend
- La vidéo occupe l'espace du lecteur sans le dévorer : une source plus petite restait à sa taille d'origine, une grande prenait tout l'écran
- Le bouton « Fermer » du lecteur était caché derrière les boutons de la fenêtre Windows

## 0.3.11 — 1er septembre 2026

### Ajouts

- Une section « À rattraper » sur l'accueil : les séries dont des épisodes sont sortis sans que tu les aies vus, avec le retard accumulé et les séries encore en diffusion en tête

## 0.3.10 — 1er septembre 2026

### Modifications

- « Redémarrer maintenant » installe la mise à jour en silence et rouvre l'app : plus d'assistant Windows à cliquer. La fermeture normale le faisait déjà ainsi

## 0.3.9 — 1er septembre 2026

### Corrections

- Les fenêtres surgissantes de la page Anime-Sama ne s'ouvrent plus dans le navigateur : elles sont bloquées, comme le fait tout navigateur par défaut
- La fenêtre reste sur le site : un clic mal placé ne peut plus emmener la page entière sur une régie publicitaire

## 0.3.8 — 1er septembre 2026

### Corrections

- La fenêtre Anime-Sama s'affichait vide en version installée : images cassées, publicités bloquées et aucun lecteur. Notre propre politique de sécurité s'appliquait à leur page, ce qui ne se voyait pas en développement où elle n'est pas posée
- La fenêtre détachée de la bande-annonce était dans le même cas

## 0.3.7 — 31 août 2026

### Ajouts

- Un lien vers l'épisode lui-même, et plus seulement vers la série : dans le panneau « Regarder » pour l'épisode en cours, et sur chaque épisode ouvert depuis la grille
- Anime-Sama s'ouvre directement sur le bon épisode, dans une fenêtre de l'app : le site n'a pas d'adresse par épisode, l'app pose le numéro avant que sa page ne le lise
- Le lien Anime-Sama mène à la page des épisodes et non plus à la fiche de la série : le hub répondait 200 sans contenir un seul épisode, ce qui suffisait à le faire retenir
- Chaque épisode diffusé de la grille porte un bouton de lecture au survol, qui ouvre directement ce numéro-là

### Corrections

- Les titres et vignettes d'épisodes étaient décalés : ils étaient appariés par position alors qu'AniList ne les renvoie ni dans l'ordre ni au complet. Sur One Piece, l'épisode 1 affichait le titre du 130

## 0.3.6 — 31 août 2026

### Modifications

- Le cache des données AniList se borne enfin : il pesait 7,4 Mo et ne diminuait jamais
- Les Réglages affichent son poids et permettent de le vider

### Corrections

- Les écrans ne gardent plus les données de la page précédente le temps d'une image en changeant de fiche

## 0.3.5 — 31 août 2026

### Ajouts

- Un lecteur pour tes fichiers locaux : associe un dossier à une série et regarde les épisodes depuis la fiche
- L'épisode se coche tout seul aux neuf dixièmes de la lecture
- Les sous-titres posés à côté de la vidéo (.srt, .vtt) s'affichent, le SubRip étant converti à la volée
- Ce que l'app ne sait pas décoder — le x265 surtout — s'ouvre dans le lecteur du système au lieu d'un carré noir

## 0.3.4 — 31 août 2026

### Corrections

- La fenêtre « Quoi de neuf » affiche enfin son contenu : GitHub livre les notes déjà converties en HTML, et l'app n'y lisait que du Markdown

## 0.3.3 — 31 août 2026

### Ajouts

- Une fenêtre « Quoi de neuf » : chaque mise à jour dit ce qu'elle apporte, rubrique par rubrique, avant d'être installée
- Un filtre sur le mur des badges — tous, débloqués, à faire — avec les badges les plus proches d'abord

### Modifications

- Les cent badges gardent le compte réel de chaque groupe même quand un filtre est actif

## 0.3.2 — 31 août 2026

### Corrections

- Un épisode qui n'est pas encore diffusé ne peut plus être coché depuis l'accueil, la bibliothèque ni l'en-tête d'une fiche
- Un épisode coché par erreur avant sa diffusion peut à nouveau être décoché
- La une de l'accueil annonce la date du prochain épisode au lieu de proposer de le marquer comme vu

## 0.3.1 — 28 août 2026

### Corrections

- Les mises à jour fonctionnent : l'app installée se croyait lancée depuis les sources et ne contactait jamais GitHub
- Le bouton « Vérifier » dit désormais pourquoi une vérification échoue au lieu de ne rien faire

## 0.3.0 — 28 août 2026

### Ajouts

- Cent badges au lieu de quarante-six, et un septième groupe, « Époques »
- Un panneau unique pour les listes personnalisées : entrer, sortir, renommer, supprimer
- Les halos de l'accueil prennent la couleur de la jaquette mise en avant

### Modifications

- Les actions groupées basculent les favoris au lieu de seulement les ajouter
