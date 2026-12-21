import { describe, expect, it } from 'vitest'
import { AS_ORIGIN, rehostAnimeSama } from './as-origin'

describe('rehostAnimeSama', () => {
  it('ramène un ancien domaine au domaine actuel', () => {
    expect(rehostAnimeSama('https://anime-sama.to/catalogue/re-zero/')).toBe(`${AS_ORIGIN}/catalogue/re-zero/`)
    expect(rehostAnimeSama('https://www.anime-sama.fr/catalogue/naruto/saison1/vf/')).toBe(
      `${AS_ORIGIN}/catalogue/naruto/saison1/vf/`
    )
    expect(rehostAnimeSama('http://anime-sama.org')).toBe(AS_ORIGIN)
  })

  it('laisse les autres sites tranquilles', () => {
    expect(rehostAnimeSama('https://franime.fr/anime/naruto')).toBe('https://franime.fr/anime/naruto')
    expect(rehostAnimeSama('https://anime-sama.tv.exemple.com/')).toBe('https://anime-sama.tv.exemple.com/')
  })
})
