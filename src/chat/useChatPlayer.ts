import { useCallback, useEffect, useRef, useState } from 'react'
import { nextConversation, replyToUser, typingDelay, type ChatLine } from '../lib/chatEngine'
import type { Pet } from '../types'

export interface ChatMessage {
  id: number
  /** A pet's line, something the visitor typed, or the label that opens a new topic. */
  kind: 'pet' | 'user' | 'topic'
  petId?: string
  text: string
}

/** How many past scripts to remember, so topics don't come round again too soon. */
const RECENT_LIMIT = 14
const PAUSE_BETWEEN_TOPICS = 3200
const MAX_MESSAGE_LENGTH = 200

/**
 * Plays scripted conversations between the pets in a room, one line at a time,
 * with a "typing…" pause before each. The visitor can pause, skip to a new
 * topic, or say something, which the pets answer before carrying on.
 */
export function useChatPlayer(pets: Pet[], roomId: string, keep = 120) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [typingId, setTypingId] = useState<string | null>(null)
  const [paused, setPaused] = useState(false)

  // Refs hold what the timers need, so a pending timer always sees the latest room.
  const petsRef = useRef(pets)
  const queue = useRef<ChatLine[]>([])
  const recent = useRef<string[]>([])
  const timer = useRef<number | undefined>(undefined)
  const nextId = useRef(1)

  useEffect(() => {
    petsRef.current = pets
  })

  const stop = useCallback(() => {
    window.clearTimeout(timer.current)
    timer.current = undefined
  }, [])

  const push = useCallback(
    (message: Omit<ChatMessage, 'id'>) => {
      const id = nextId.current++
      setMessages((list) => [...list, { ...message, id }].slice(-keep))
    },
    [keep],
  )

  /** Show the next line: first "typing…", then the message, then wait and go again. */
  const step = useCallback(() => {
    stop()
    const room = petsRef.current
    if (room.length === 0) return

    if (queue.current.length === 0) {
      const convo = nextConversation(room, { roomId, recent: recent.current })
      if (!convo) return
      recent.current = [...recent.current, convo.scriptId].slice(-RECENT_LIMIT)
      queue.current = convo.lines
      push({ kind: 'topic', text: convo.topic })
    }

    const line = queue.current[0]
    const pet = room.find((p) => p.id === line.petId)
    if (!pet) {
      // The speaker left the room mid-conversation: drop it and start a new one.
      queue.current = []
      timer.current = window.setTimeout(step, 400)
      return
    }

    setTypingId(pet.id)
    timer.current = window.setTimeout(() => {
      queue.current = queue.current.slice(1)
      setTypingId(null)
      push({ kind: 'pet', petId: pet.id, text: line.text })
      const gap = queue.current.length === 0 ? PAUSE_BETWEEN_TOPICS : 500 + Math.random() * 600
      timer.current = window.setTimeout(step, gap)
    }, typingDelay(line.text, pet))
  }, [push, roomId, stop])

  // Start, pause, resume, and restart whenever the pets in the room change.
  const roomKey = pets.map((p) => p.id).join('|')
  const lastRoomKey = useRef(roomKey)
  useEffect(() => {
    if (lastRoomKey.current !== roomKey) {
      lastRoomKey.current = roomKey
      queue.current = []
    }
    stop()
    setTypingId(null)
    if (paused) return
    timer.current = window.setTimeout(step, 700)
    return stop
  }, [paused, roomKey, step, stop])

  /** The visitor says something; the pets answer, then go back to their own chat. */
  const say = useCallback(
    (text: string) => {
      const clean = text.trim().slice(0, MAX_MESSAGE_LENGTH)
      if (!clean) return
      stop()
      setTypingId(null)
      push({ kind: 'user', text: clean })
      queue.current = replyToUser(clean, petsRef.current)
      setPaused(false)
      timer.current = window.setTimeout(step, 600)
    },
    [push, step, stop],
  )

  /** Drop the current conversation and start a new topic. */
  const skip = useCallback(() => {
    stop()
    queue.current = []
    setTypingId(null)
    setPaused(false)
    timer.current = window.setTimeout(step, 250)
  }, [step, stop])

  return { messages, typingId, paused, setPaused, say, skip }
}
