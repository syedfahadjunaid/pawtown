import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { RESIDENTS } from '../data/pets'
import { applyAction, decay, initialMeters, type ActionResult, type CareAction, type Meters } from '../lib/care'
import { parseIds, parseMeters, parsePets } from '../lib/parse'
import { useStoredState } from '../lib/storage'
import type { Pet } from '../types'

interface PetsApi {
  /** Residents first, then the visitor's own pets. */
  pets: Pet[]
  byId: (id: string | undefined) => Pet | undefined
  /** Add a new custom pet, or update one that already exists. */
  savePet: (pet: Pet) => void
  deletePet: (id: string) => void
  isFavourite: (id: string) => boolean
  toggleFavourite: (id: string) => void
  /** A pet's meters, brought up to date for the given moment. */
  metersFor: (pet: Pet, now?: number) => Meters
  /** Feed, pet, play with or tuck in a pet, and save the result. */
  act: (pet: Pet, action: CareAction) => ActionResult
}

const PetsContext = createContext<PetsApi | null>(null)

/** Holds everything the visitor has done: their own pets, favourites and care meters. */
export function PetsProvider({ children }: { children: ReactNode }) {
  const [custom, setCustom] = useStoredState<Pet[]>('pets', [], parsePets)
  const [favs, setFavs] = useStoredState<string[]>('favs', [], parseIds)
  const [meters, setMeters] = useStoredState<Record<string, Meters>>('meters', {}, parseMeters)

  const pets = useMemo(() => [...RESIDENTS, ...custom], [custom])
  const index = useMemo(() => new Map(pets.map((p) => [p.id, p])), [pets])

  const byId = useCallback((id: string | undefined) => (id ? index.get(id) : undefined), [index])

  const savePet = useCallback(
    (pet: Pet) =>
      setCustom((list) =>
        list.some((p) => p.id === pet.id) ? list.map((p) => (p.id === pet.id ? pet : p)) : [...list, pet],
      ),
    [setCustom],
  )

  const deletePet = useCallback(
    (id: string) => {
      setCustom((list) => list.filter((p) => p.id !== id))
      setFavs((list) => list.filter((f) => f !== id))
      setMeters((all) => {
        const rest = { ...all }
        delete rest[id]
        return rest
      })
    },
    [setCustom, setFavs, setMeters],
  )

  const isFavourite = useCallback((id: string) => favs.includes(id), [favs])

  const toggleFavourite = useCallback(
    (id: string) => setFavs((list) => (list.includes(id) ? list.filter((f) => f !== id) : [...list, id])),
    [setFavs],
  )

  const metersFor = useCallback(
    (pet: Pet, now: number = Date.now()) => decay(meters[pet.id] ?? initialMeters(pet, now), now),
    [meters],
  )

  const act = useCallback(
    (pet: Pet, action: CareAction) => {
      const now = Date.now()
      const result = applyAction(meters[pet.id] ?? initialMeters(pet, now), action, now)
      setMeters((all) => ({ ...all, [pet.id]: result.meters }))
      return result
    },
    [meters, setMeters],
  )

  const api = useMemo<PetsApi>(
    () => ({ pets, byId, savePet, deletePet, isFavourite, toggleFavourite, metersFor, act }),
    [pets, byId, savePet, deletePet, isFavourite, toggleFavourite, metersFor, act],
  )

  return <PetsContext.Provider value={api}>{children}</PetsContext.Provider>
}

export function usePets(): PetsApi {
  const api = useContext(PetsContext)
  if (!api) throw new Error('usePets must be used inside <PetsProvider>')
  return api
}
