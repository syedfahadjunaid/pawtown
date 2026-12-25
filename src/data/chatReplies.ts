import type { SpeciesId } from '../types'

/** What a visitor's message seems to be about. */
export type Intent =
  | 'greeting'
  | 'food'
  | 'walk'
  | 'bath'
  | 'vet'
  | 'sleep'
  | 'play'
  | 'love'
  | 'sad'
  | 'question'
  | 'default'

/** Checked in order; the first match wins. */
export const INTENT_PATTERNS: [Intent, RegExp][] = [
  ['vet', /\b(vet|doctor|injection|vaccine|vaccination|medicine|check-?up)\b/i],
  ['bath', /\b(bath|bathtime|shower|wash|shampoo|groom|grooming)\b/i],
  [
    'food',
    /\b(food|treats?|snacks?|dinner|breakfast|lunch|hungry|eat|eating|feed|fed|kibble|tuna|salmon|chicken|carrots?|cheese|biscuits?|seeds?|hay|lettuce|millet)\b/i,
  ],
  ['walk', /\b(walk|walks|walkies|park|outside|garden|fetch|lead|leash)\b/i],
  ['play', /\b(play|playing|playtime|toys?|ball|game|games|zoomies|laser)\b/i],
  ['sleep', /\b(sleep|sleepy|sleeping|nap|naps|bed|bedtime|good ?night|night night|zzz)\b/i],
  ['sad', /\b(sad|bad day|upset|lonely|stressed|crying|rough day|tired|exhausted)\b/i],
  [
    'love',
    /\b(love|cute|cutest|adorable|good (boy|girl|pet|cat|dog|bird|fish|bunny)|best|pretty|beautiful|sweet|cuddles?|hugs?|kiss(es)?|favourite|favorite)\b/i,
  ],
  ['greeting', /\b(hi|hello|hey|hiya|howdy|good (morning|evening|afternoon)|greetings)\b/i],
]

type ReplyBank = { any: string[] } & Partial<Record<SpeciesId, string[]>>

/**
 * Replies to a visitor. {me} is the speaker's own name, {sound} their species
 * noise and {other} another pet in the room.
 */
export const REPLIES: Record<Intent, ReplyBank> = {
  greeting: {
    any: ['Hi hi hi! 👋', 'Oh! The human can type!', 'Hello! Did you bring snacks?', '{sound}! Welcome to the chat.'],
    cat: ["Oh. It's you. …Hi.", 'You may greet me. Briefly.'],
    dog: ['HI!!! HI!!! I MISSED YOU SO MUCH!!! (it has been four minutes)', 'HELLO BEST FRIEND!! 🐾'],
    rabbit: ['*nose wiggle* hello!', 'Hi! I did a little hop when I saw your message.'],
    hamster: ["hi!! sorry, typing fast, I'm mid-wheel", '*pops out of the bedding* oh! hello!'],
    guineapig: ['WHEEK! I mean… hello!', 'Hi! Is that a bag I hear rustling?'],
    budgie: ['HELLO! Hello! Hello! (I like that word)', 'Pretty bird says hi! ✨'],
    goldfish: ["blub! Hi! I'm at the front of the tank, waving.", 'Oh hello! I remember you! (See? Months.)'],
    turtle: ['Hello. I started typing this reply yesterday.', '…hi. 🐢'],
  },
  food: {
    any: [
      'Did someone say FOOD?',
      "I'm listening. Very closely.",
      'Yes. The answer is yes. What was the question?',
      "I haven't eaten in at least twenty minutes.",
    ],
    cat: [
      "If it's the salmon one, I accept. If it's the brown pebbles, we need to talk.",
      'Put it in the bowl and step away.',
    ],
    dog: [
      "FOOD?! I love food! What kind? Doesn't matter! YES!",
      "I will sit. I'm sitting. Look how nicely I'm sitting.",
    ],
    rabbit: ["Is it hay? Tell me it's the fresh hay.", "A treat? I'll do a binky for a bit of banana."],
    hamster: ["I'll take it. For my cheeks. For later.", 'Sunflower seeds? I have room for exactly… all of them.'],
    guineapig: ['WHEEK WHEEK WHEEK WHEEK', "Bell pepper? Lettuce? I'm popcorning already."],
    budgie: ['Millet! Millet! MILLET!', "Seeds, please. I'll fling most of them on the floor, as is tradition."],
    goldfish: [
      "Yes please! Just a pinch though. I'll act hungry forever, so don't believe me.",
      'FOOD. *swims in excited circles*',
    ],
    turtle: ["A strawberry would be nice. I'll be there by Thursday.", "I'll eat it. Slowly. With great respect."],
  },
  walk: {
    any: ['Outside has so many smells. I approve.', 'Can we bring snacks?', "I'll watch from the window, thanks."],
    dog: ["WALK?! DID YOU SAY WALK?! I'M AT THE DOOR", 'WALK WALK WALK WALK WALK 🐾'],
    cat: [
      "Outside is cold and has weather. I'll supervise from the window sill.",
      'You go. Tell me how it was. Briefly.',
    ],
    rabbit: ['Garden time? I call the dandelion patch.'],
    hamster: ["I've got a wheel. It's like a walk, but it never ends."],
    guineapig: ["Floor time counts as a walk. I'm ready."],
    budgie: ["I'll fly a lap of the living room instead. Faster."],
    goldfish: ["I'll swim a lap in solidarity."],
    turtle: ["I'd love a walk. Shall we say… twenty centimetres?"],
  },
  bath: {
    any: ['Absolutely not.', 'I am already clean. I was born clean.', 'Who told you that word?'],
    cat: [
      'I clean myself with my own tongue, like a professional. Keep your water.',
      'Try it and I become liquid. Angry liquid.',
    ],
    dog: ['Bath?! …oh. THAT kind of bath. *hides behind the sofa*', 'Only if I can shake dry in the living room.'],
    rabbit: ["Rabbits don't do baths. We do grooming. Elegantly."],
    hamster: ['Sand bath only! Water is not for hamsters.'],
    guineapig: ['Can it be a snack instead of a bath?'],
    budgie: ['A little splash in my dish? YES. I love a splash.'],
    goldfish: ["I'm always in the bath. It's great. Come in.", 'Living the dream over here. blub.'],
    turtle: ['I live in one. Highly recommend.'],
  },
  vet: {
    any: ["I'm suddenly very busy that day.", 'I feel great. Never better. No need.', 'Will there be treats afterwards?'],
    cat: ["I know where the carrier is kept. I've already hidden."],
    dog: ["The vet has treats AND a thermometer. It's a complicated relationship."],
    rabbit: ["*thump* That's my answer."],
    hamster: ["I'll be in my tunnel. The deep one."],
    turtle: ["Fine. But I'm staying in my shell the whole time."],
  },
  sleep: {
    any: ['Naps are my favourite hobby.', 'Goodnight! Dream about snacks. 💤', 'Five more minutes.'],
    cat: ["I've already had six naps today. I'm exhausted.", "Sleep? I'm about to start my 3am shift."],
    dog: ["Can I sleep on the bed? I'll only take up… all of it."],
    rabbit: ["I'm going to flop over dramatically. Don't panic, it means I'm comfy."],
    hamster: ['Goodnight to you! Good MORNING to me. Wheel time.'],
    guineapig: ['I nap in ten-minute pieces. Very efficient.'],
    budgie: ["Cover the cage and I'm out like a light. *beak grinding*"],
    goldfish: ["I sleep with my eyes open. Don't be weird about it."],
    turtle: ["I'll tuck into my shell. Built-in bedroom."],
  },
  play: {
    any: ["PLAY TIME! I've been ready my whole life.", 'Yes! What are we playing?', "I'll play if there's a snack break."],
    cat: [
      "Wiggle the string. No, slower. Now faster. You're learning.",
      "I'll play for ninety seconds, then ignore the toy forever.",
    ],
    dog: ['BALL?! Throw it! Throw it! THROW IT!', "Tug of war! I'm not letting go! I'm never letting go!"],
    rabbit: ['Chase me round the sofa! I do sharp turns.'],
    hamster: ['Tunnel race! First one to the food bowl wins. (I always win.)'],
    guineapig: ['Tunnel zoomies!! Wheee!'],
    budgie: ["Bell! Ring the bell! I'll ring the bell! 🔔"],
    goldfish: ["Let's play follow-the-finger on the glass!"],
    turtle: ["Tag. You're it. I'll start running now. See you next week."],
  },
  love: {
    any: [
      'Aww. 🥰 Say it again.',
      'I love you too. Is this about snacks? It can be about snacks.',
      '*happy {sound}*',
    ],
    cat: ['I know. But you may continue.', '*slow blink* …That means the same thing, by the way.'],
    dog: [
      'I LOVE YOU MORE!! I love you the MOST!! *tail goes helicopter*',
      "You're my favourite human in the whole park!",
    ],
    rabbit: ['*tooth purr* 🐰💕', "I'm going to lick your hand now. That's a big deal."],
    hamster: ['*offers you a sunflower seed* This is the highest honour.'],
    guineapig: ['*purrs and popcorns at the same time*'],
    budgie: ['Pretty human! Pretty human! 💙'],
    goldfish: ['*wiggles at the glass* That\'s fish for "me too".'],
    turtle: ["I've liked you for a long time. I just hadn't finished saying it."],
  },
  sad: {
    any: [
      "Oh no. Come here. I'll sit on you until you feel better.",
      "Bad days are for blankets and snacks. I'll bring both.",
      "I'm sending you a nose boop. Boop. 💗",
    ],
    cat: ['I will allow one (1) cuddle. For medical reasons.', "I'll purr on your chest. It helps. Probably."],
    dog: ["I'm putting my head on your knee right now. I'm not moving until you smile."],
    rabbit: ["I'll sit very close and be very soft."],
    guineapig: ["I'll share my hay with you. It always helps me."],
    turtle: ['Slow down. Find a warm spot. Things look better from a warm spot.'],
  },
  question: {
    any: [
      'Good question. Have you tried asking the snack cupboard?',
      "I don't know, but I'll look very wise while I think about it.",
      'Hmm. *tilts head*',
      'The answer is probably "treats". It usually is.',
    ],
    cat: ["I know the answer. I'm just not telling.", 'Why do you ask? Who sent you?'],
    dog: ["I don't know!! But I'm so happy you asked ME!!"],
    budgie: ['Let me ask the bird in the mirror. He knows everything.'],
    goldfish: ['Ooh. I knew this one. In March.'],
    turtle: ["Let me think. I'll get back to you in a few days."],
  },
  default: {
    any: [
      'Interesting. Tell me more while I pretend to understand.',
      "I didn't get all of that, but I liked your tone.",
      '{sound}?',
      'Noted. Anyway, is it dinner time?',
      'I agree, probably. What did you say?',
      'I showed your message to {other}. We are both confused, but supportive.',
    ],
    cat: ['Fascinating. *knocks your pen off the table*', "I heard you. I'm choosing not to react."],
    dog: ["I don't know what that means, but I LOVE it!!", '*head tilt* …*other head tilt*'],
    rabbit: ['*ears go up* ooh.', '*nose wiggles thoughtfully*'],
    hamster: ['One sec, storing that in my cheeks for later.'],
    guineapig: ['Does that mean lettuce? Wheek?'],
    budgie: ["I'm going to repeat that for the next six hours."],
    goldfish: ['blub. (That means yes.)', "I'll remember that. For months!"],
    turtle: ['Hm. Yes. Slowly, I agree.', "I'll think about it on my rock."],
  },
}
