/**
 * L'adresse d'Anime-Sama, seul endroit à changer quand ils changent de domaine.
 *
 * Ils en changent souvent : `.to` renvoie vers une page « transfert » depuis
 * décembre 2026. Les adresses gardées sous l'ancien domaine (cache des
 * réponses, liens déjà ouverts) passent par `rehostAnimeSama`.
 */
export const AS_ORIGIN = 'https://anime-sama.tv'

/** N'importe quel domaine d'Anime-Sama, `www.` compris. */
const ANY_ORIGIN = /^https?:\/\/(?:www\.)?anime-sama\.[a-z]+(?=\/|$)/i

/** Une adresse d'Anime-Sama ramenée au domaine actuel ; les autres sont rendues telles quelles. */
export function rehostAnimeSama(url: string): string {
  return url.replace(ANY_ORIGIN, AS_ORIGIN)
}
