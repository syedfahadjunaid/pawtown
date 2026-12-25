import { describe, expect, it } from 'vitest'
import { SCRIPTS, type Script } from '../data/chatScripts'
import { REPLIES } from '../data/chatReplies'
import { RESIDENTS } from '../data/pets'
import { ROOMS } from '../data/rooms'
import type { Pet } from '../types'
import { castScript, detectIntent, fits, mentionedPets, nextConversation, replyToUser } from './chatEngine'
import { mulberry32 } from './util'

const byId = (id: string): Pet => {
  const pet = RESIDENTS.find((p) => p.id === id)
  if (!pet) throw new Error(`no resident called ${id}`)
  return pet
}

describe('the script library', () => {
  it('has unique ids', () => {
    const ids = SCRIPTS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('only uses roles it has defined, in lines and in placeholders', () => {
    for (const script of SCRIPTS) {
      const roles = Object.keys(script.roles)
      for (const [role, text] of script.lines) {
        expect(roles, `${script.id} speaker`).toContain(role)
        for (const match of text.matchAll(/\{(\w+)(?:\.\w+)?\}/g)) {
          expect(roles, `${script.id} placeholder`).toContain(match[1])
        }
      }
    }
  })

  it('gives every role at least one line', () => {
    for (const script of SCRIPTS) {
      const speakers = new Set(script.lines.map(([role]) => role))
      expect([...speakers].sort(), script.id).toEqual(Object.keys(script.roles).sort())
    }
  })

  it('only names rooms that exist', () => {
    const roomIds = ROOMS.map((r) => r.id)
    for (const script of SCRIPTS) {
      for (const room of script.rooms ?? []) expect(roomIds).toContain(room)
    }
  })

  it('can be fully cast from the residents, with nothing left unfilled', () => {
    for (const script of SCRIPTS) {
      const convo = nextConversation(RESIDENTS, { scripts: [script], rng: mulberry32(7) })
      expect(convo, script.id).not.toBeNull()
      for (const line of convo!.lines) expect(line.text, script.id).not.toMatch(/[{}]/)
    }
  })
})

describe('castScript', () => {
  const sofa: Script = SCRIPTS.find((s) => s.id === 'sofa-negotiations')!

  it('respects species rules', () => {
    const cast = castScript(sofa, [byId('mochi'), byId('biscuit'), byId('kiwi')], mulberry32(1))
    expect(cast?.A.species).toBe('cat')
    expect(cast?.B.species).toBe('dog')
  })

  it('returns null when the room cannot fill the roles', () => {
    expect(castScript(sofa, [byId('mochi'), byId('luna')], mulberry32(1))).toBeNull()
  })

  it('never gives two roles to the same pet', () => {
    const three = SCRIPTS.find((s) => s.id === 'who-ate-it')!
    for (let seed = 0; seed < 50; seed++) {
      const cast = castScript(three, RESIDENTS.slice(0, 4), mulberry32(seed))!
      expect(new Set(Object.values(cast).map((p) => p.id)).size).toBe(3)
    }
    expect(castScript(three, RESIDENTS.slice(0, 2))).toBeNull()
  })

  it('respects personality rules', () => {
    const grumpy = SCRIPTS.find((s) => s.id === 'good-morning-allegedly')!
    const cast = castScript(grumpy, RESIDENTS, mulberry32(3))!
    expect(cast.A.vibe).toBe('grumpy')
    expect(fits(cast.B, grumpy.roles.B)).toBe(true)
  })
})

describe('nextConversation', () => {
  it('only uses pets that are in the room', () => {
    for (const room of ROOMS) {
      const pets = room.members.map(byId)
      const ids = pets.map((p) => p.id)
      for (let seed = 0; seed < 100; seed++) {
        const convo = nextConversation(pets, { roomId: room.id, rng: mulberry32(seed) })!
        expect(convo.lines.length).toBeGreaterThan(0)
        for (const line of convo.lines) {
          expect(ids).toContain(line.petId)
          expect(line.text).not.toMatch(/[{}]/)
        }
      }
    }
  })

  it('does not repeat a script that was played recently', () => {
    const pets = ROOMS[0].members.map(byId)
    const rng = mulberry32(42)
    const recent: string[] = []
    for (let i = 0; i < 12; i++) {
      const convo = nextConversation(pets, { roomId: 'sofa', recent, rng })!
      expect(recent).not.toContain(convo.scriptId)
      recent.push(convo.scriptId)
    }
  })

  it('keeps room-only scripts out of other rooms', () => {
    const pets = [byId('miso'), byId('peanut')]
    for (let seed = 0; seed < 200; seed++) {
      const convo = nextConversation(pets, { roomId: 'garden', rng: mulberry32(seed) })!
      expect(convo.scriptId).not.toBe('3am-zoomies')
    }
  })

  it('still finds something for a pet on their own', () => {
    const convo = nextConversation([byId('pickle')], { rng: mulberry32(5) })!
    expect(convo.lines.every((l) => l.petId === 'pickle')).toBe(true)
  })

  it('has nothing to say in an empty room', () => {
    expect(nextConversation([])).toBeNull()
  })
})

describe('talking to the pets', () => {
  it('spots what a message is about', () => {
    expect(detectIntent('Who wants a treat?')).toBe('food')
    expect(detectIntent('walk time!')).toBe('walk')
    expect(detectIntent('time for a bath')).toBe('bath')
    expect(detectIntent('we are off to the vet')).toBe('vet')
    expect(detectIntent('good night everyone')).toBe('sleep')
    expect(detectIntent("who's a good pet")).toBe('love')
    expect(detectIntent('hello there')).toBe('greeting')
    expect(detectIntent('what is the meaning of life?')).toBe('question')
    expect(detectIntent('blah blah')).toBe('default')
    // "hi" must be a whole word, not part of another one
    expect(detectIntent('this thing')).toBe('default')
  })

  it('finds pets mentioned by name, as whole words only', () => {
    const pets = [byId('mochi'), byId('miso'), byId('kiwi')]
    expect(mentionedPets('hey MOCHI, come here', pets).map((p) => p.id)).toEqual(['mochi'])
    expect(mentionedPets('I had miso soup', pets).map((p) => p.id)).toEqual(['miso'])
    expect(mentionedPets('kiwis are fruit', pets)).toEqual([])
  })

  it('lets a named pet answer', () => {
    const pets = ROOMS[0].members.map(byId)
    for (let seed = 0; seed < 30; seed++) {
      const replies = replyToUser('Pepper, do you want a treat?', pets, mulberry32(seed))
      expect(replies.map((r) => r.petId)).toEqual(['pepper'])
    }
  })

  it('gives one to three finished replies from pets in the room', () => {
    const pets = ROOMS[1].members.map(byId)
    const ids = pets.map((p) => p.id)
    const messages = ['hello!', 'dinner time', 'I love you all', 'why is the sky blue?', 'asdf', 'feeling sad today']
    for (const message of messages) {
      for (let seed = 0; seed < 40; seed++) {
        const replies = replyToUser(message, pets, mulberry32(seed))
        expect(replies.length).toBeGreaterThanOrEqual(1)
        expect(replies.length).toBeLessThanOrEqual(3)
        expect(new Set(replies.map((r) => r.petId)).size).toBe(replies.length)
        for (const reply of replies) {
          expect(ids).toContain(reply.petId)
          expect(reply.text).not.toMatch(/[{}]/)
        }
      }
    }
  })

  it('has a general reply ready for every kind of message', () => {
    for (const [intent, bank] of Object.entries(REPLIES)) {
      expect(bank.any.length, intent).toBeGreaterThan(0)
    }
  })

  it('stays quiet in an empty room', () => {
    expect(replyToUser('hello?', [])).toEqual([])
  })
})
