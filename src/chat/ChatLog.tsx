import { Portrait } from '../components/bits'
import { Icon } from '../components/Icon'
import { SPECIES } from '../data/species'
import { cx } from '../lib/util'
import type { Pet } from '../types'
import type { ChatMessage } from './useChatPlayer'

interface ChatLogProps {
  messages: ChatMessage[]
  typingId: string | null
  byId: (id: string | undefined) => Pet | undefined
}

/** The list of chat bubbles, plus a "typing…" bubble for whoever is about to speak. */
export function ChatLog({ messages, typingId, byId }: ChatLogProps) {
  const typist = byId(typingId ?? undefined)
  return (
    <>
      {messages.map((message) => {
        if (message.kind === 'topic') {
          return (
            <p key={message.id} className="msg-topic">
              <Icon name="sparkle" />
              {message.text}
            </p>
          )
        }
        if (message.kind === 'user') {
          return (
            <div key={message.id} className="msg msg--user">
              <div className="msg__body">
                <span className="msg__name">You</span>
                <p className="msg__bubble">{message.text}</p>
              </div>
            </div>
          )
        }
        const pet = byId(message.petId)
        if (!pet) return null
        return (
          <div key={message.id} className={cx('msg', `tone-${SPECIES[pet.species].tone}`)}>
            <Portrait pet={pet} />
            <div className="msg__body">
              <span className="msg__name">{pet.name}</span>
              <p className="msg__bubble">{message.text}</p>
            </div>
          </div>
        )
      })}
      {typist && (
        <div className={cx('msg', `tone-${SPECIES[typist.species].tone}`)}>
          <Portrait pet={typist} />
          <div className="msg__body">
            <span className="msg__name">{typist.name}</span>
            <div className="msg__bubble typing" role="img" aria-label={`${typist.name} is typing`}>
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
