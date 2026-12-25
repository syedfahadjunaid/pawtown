import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChatLog } from '../chat/ChatLog'
import { useChatPlayer } from '../chat/useChatPlayer'
import { Portrait } from '../components/bits'
import { Icon } from '../components/Icon'
import { MAX_ROOM_SIZE, MIN_ROOM_SIZE, ROOMS, type Room } from '../data/rooms'
import { SPECIES } from '../data/species'
import { useTitle } from '../hooks'
import { cx } from '../lib/util'
import { usePets } from '../state/PetsContext'
import type { Pet } from '../types'

const QUICK_MESSAGES = ['Hello everyone!', 'Who wants a treat?', 'Walk time!', "Who's the cutest?", 'Bath time…', 'Goodnight!']

export default function Chat() {
  useTitle('Chat')
  const { pets, byId } = usePets()
  const [params] = useSearchParams()
  // Arriving from a profile ("Chat with Mochi") puts that pet in the room.
  const guest = byId(params.get('with') ?? undefined)

  const [roomId, setRoomId] = useState(() => ROOMS.find((r) => guest && r.members.includes(guest.id))?.id ?? ROOMS[0].id)
  const [members, setMembers] = useState<Record<string, string[]>>(() => {
    const initial = Object.fromEntries(ROOMS.map((r) => [r.id, [...r.members]]))
    if (guest && !initial[roomId].includes(guest.id)) {
      initial[roomId] = [guest.id, ...initial[roomId]].slice(0, MAX_ROOM_SIZE)
    }
    return initial
  })

  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0]
  const present = members[room.id].map((id) => byId(id)).filter((p): p is Pet => Boolean(p))
  const presentIds = new Set(present.map((p) => p.id))

  const toggle = (id: string) =>
    setMembers((all) => {
      const list = all[room.id]
      return { ...all, [room.id]: list.includes(id) ? list.filter((m) => m !== id) : [...list, id] }
    })

  return (
    <div className="page wrap">
      <header className="page-head">
        <h1>The group chat</h1>
        <p className="lead">
          The pets of Pawtown never stop talking. Pick a room, choose who's in it, and listen in. Or say hello yourself.
        </p>
      </header>

      <div className="chat-layout">
        <ChatWindow key={room.id} room={room} pets={present} />

        <aside className="chat-side">
          <section className={cx('card pad', `tone-${room.tone}`)}>
            <h2 className="h3">Rooms</h2>
            <ul className="rooms">
              {ROOMS.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    className={cx('room', `tone-${r.tone}`)}
                    aria-pressed={r.id === room.id}
                    onClick={() => setRoomId(r.id)}
                  >
                    <span className="room__name">{r.name}</span>
                    <span className="room__blurb">{r.blurb}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="card pad tone-butter">
            <h2 className="h3">Who's in the room</h2>
            <p className="hint">
              Tap to invite or send out. {MIN_ROOM_SIZE} to {MAX_ROOM_SIZE} pets at a time.
            </p>
            <ul className="members">
              {pets.map((pet) => {
                const inRoom = presentIds.has(pet.id)
                const locked = inRoom ? present.length <= MIN_ROOM_SIZE : present.length >= MAX_ROOM_SIZE
                return (
                  <li key={pet.id}>
                    <button
                      type="button"
                      className={cx('member', `tone-${SPECIES[pet.species].tone}`)}
                      aria-pressed={inRoom}
                      disabled={locked}
                      onClick={() => toggle(pet.id)}
                    >
                      <Portrait pet={pet} size="2rem" />
                      {pet.name}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  )
}

function ChatWindow({ room, pets }: { room: Room; pets: Pet[] }) {
  const { byId } = usePets()
  const { messages, typingId, paused, setPaused, say, skip } = useChatPlayer(pets, room.id)
  const [draft, setDraft] = useState('')

  // Keep the newest message in view, unless the visitor has scrolled up to read.
  const logRef = useRef<HTMLDivElement>(null)
  const stick = useRef(true)
  useEffect(() => {
    const log = logRef.current
    if (log && stick.current) log.scrollTop = log.scrollHeight
  }, [messages, typingId])

  const send = (event: FormEvent) => {
    event.preventDefault()
    if (!draft.trim()) return
    stick.current = true
    say(draft)
    setDraft('')
  }

  return (
    <section className={cx('card chatbox', `tone-${room.tone}`)} aria-label={`${room.name} chat`}>
      <header className="chatbox__head">
        <div className="chatbox__faces" aria-hidden="true">
          {pets.slice(0, 4).map((pet) => (
            <Portrait key={pet.id} pet={pet} size="2.2rem" />
          ))}
        </div>
        <div className="chatbox__title">
          <h2>{room.name}</h2>
          <p>{pets.map((p) => p.name).join(', ')}</p>
        </div>
        <div className="chatbox__controls">
          <button
            type="button"
            className="btn btn--sm btn--ghost"
            onClick={() => setPaused(!paused)}
            aria-pressed={paused}
            aria-label={paused ? 'Resume the chat' : 'Pause the chat'}
          >
            <Icon name={paused ? 'play' : 'pause'} />
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>
          <button type="button" className="btn btn--sm btn--butter" onClick={skip} aria-label="Start a new topic">
            <Icon name="shuffle" />
            <span>New topic</span>
          </button>
        </div>
      </header>

      <div
        className="chatbox__log"
        ref={logRef}
        role="log"
        aria-label="Messages"
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 90
        }}
      >
        <ChatLog messages={messages} typingId={typingId} byId={byId} />
        {paused && <p className="msg-topic">Paused. The pets are holding their breath.</p>}
      </div>

      <form className="chatbox__form" onSubmit={send}>
        <div className="quick" role="group" aria-label="Quick messages">
          {QUICK_MESSAGES.map((text) => (
            <button
              key={text}
              type="button"
              className="chip"
              onClick={() => {
                stick.current = true
                say(text)
              }}
            >
              {text}
            </button>
          ))}
        </div>
        <div className="composer">
          <label className="sr-only" htmlFor="chat-input">
            Say something to the pets
          </label>
          <input
            id="chat-input"
            className="input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Say something to the pets…"
            maxLength={200}
            autoComplete="off"
            enterKeyHint="send"
          />
          <button type="submit" className="btn" aria-label="Send" disabled={!draft.trim()}>
            <Icon name="send" />
          </button>
        </div>
        <p className="hint">
          Replies are scripted for fun. The pets notice their names and words like treat, walk, bath, nap and play.
        </p>
      </form>
    </section>
  )
}
