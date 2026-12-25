import { describe, expect, it } from 'vitest'
import { RESIDENTS } from '../data/pets'
import { parseIds, parseMeters, parsePet, parsePets } from './parse'
import { loadJSON, saveJSON, STORAGE_PREFIX, type StoreLike } from './storage'

function fakeStore(initial: Record<string, string> = {}): StoreLike & { data: Map<string, string> } {
  const data = new Map(Object.entries(initial))
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
  }
}

describe('saving and loading', () => {
  it('round-trips a value under the Pawtown prefix', () => {
    const store = fakeStore()
    expect(saveJSON('favs', ['mochi', 'kiwi'], store)).toBe(true)
    expect(store.data.has(`${STORAGE_PREFIX}favs`)).toBe(true)
    expect(loadJSON('favs', [], undefined, store)).toEqual(['mochi', 'kiwi'])
  })

  it('falls back when nothing is saved, the data is broken, or the parser objects', () => {
    expect(loadJSON('nope', 'fallback', undefined, fakeStore())).toBe('fallback')
    expect(loadJSON('bad', 7, undefined, fakeStore({ [`${STORAGE_PREFIX}bad`]: '{not json' }))).toBe(7)
    const store = fakeStore({ [`${STORAGE_PREFIX}x`]: '1' })
    const fussy = (): number => {
      throw new Error('no thanks')
    }
    expect(loadJSON('x', 5, fussy, store)).toBe(5)
  })

  it('copes when there is no storage at all, or it is full', () => {
    expect(loadJSON('favs', ['a'], undefined, null)).toEqual(['a'])
    expect(saveJSON('favs', [], null)).toBe(false)
    const full: StoreLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota')
      },
    }
    expect(saveJSON('favs', [], full)).toBe(false)
  })
})

describe('reading saved pets', () => {
  const saved = { ...RESIDENTS[0], id: 'my-abc', name: '  Noodle  ', custom: true }

  it('keeps a well-formed pet and trims the name', () => {
    const pet = parsePet(JSON.parse(JSON.stringify(saved)))
    expect(pet).toMatchObject({ id: 'my-abc', name: 'Noodle', species: 'cat', custom: true })
  })

  it('rejects pets with no name, an unknown species or a resident id', () => {
    expect(parsePet({ ...saved, name: '   ' })).toBeNull()
    expect(parsePet({ ...saved, species: 'dragon' })).toBeNull()
    expect(parsePet({ ...saved, id: 'mochi' })).toBeNull()
    expect(parsePet(null)).toBeNull()
    expect(parsePet('cat')).toBeNull()
  })

  it('repairs odd values instead of crashing', () => {
    const pet = parsePet({
      id: 'my-1',
      name: 'Bean',
      species: 'dog',
      stats: { cuddly: 99, energy: -4, mischief: 'lots' },
      colors: { fur: 'red', fur2: '#ABCDEF' },
      vibe: 'sparkly',
      birthday: { d: 40, m: 2 },
      likes: ['naps', 12, '   ', 'x'.repeat(200)],
      ageYears: 'old',
    })!
    expect(pet.stats).toEqual({ cuddly: 5, energy: 1, mischief: 3, appetite: 3 })
    expect(pet.colors.fur).toMatch(/^#[0-9a-f]{6}$/)
    expect(pet.colors.fur2).toBe('#abcdef')
    expect(pet.vibe).toBe('sweet')
    expect(pet.birthday).toBeUndefined()
    expect(pet.likes).toHaveLength(2)
    expect(pet.likes[1]).toHaveLength(60)
    expect(pet.ageYears).toBe(1)
  })

  it('drops duplicates and junk from a saved list', () => {
    expect(parsePets([saved, saved, 'junk', { id: 'my-2' }])).toHaveLength(1)
    expect(parsePets('not a list')).toEqual([])
  })
})

describe('reading other saved data', () => {
  it('keeps only text ids, once each', () => {
    expect(parseIds(['a', 'a', 3, null, 'b'])).toEqual(['a', 'b'])
    expect(parseIds({})).toEqual([])
  })

  it('keeps only complete meters, within range', () => {
    const meters = parseMeters({
      mochi: { tummy: 50, joy: 150, energy: -5, at: 123 },
      broken: { tummy: 'full' },
    })
    expect(meters).toEqual({ mochi: { tummy: 50, joy: 100, energy: 0, at: 123 } })
    expect(parseMeters(null)).toEqual({})
  })
})
