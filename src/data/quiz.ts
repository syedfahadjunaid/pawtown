import type { SpeciesId } from '../types'

export interface QuizAnswer {
  label: string
  /** Points this answer adds for each species. */
  points: Partial<Record<SpeciesId, number>>
}

export interface QuizQuestion {
  id: string
  prompt: string
  answers: QuizAnswer[]
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 'time',
    prompt: 'How much time can you give a pet each day?',
    answers: [
      { label: 'Hours! I want a shadow that follows me everywhere.', points: { dog: 3, rabbit: 1, cat: 1 } },
      { label: 'An hour or two of play and cuddles.', points: { cat: 3, rabbit: 2, guineapig: 2, budgie: 2 } },
      { label: 'About half an hour, most days.', points: { hamster: 3, guineapig: 1, budgie: 1, turtle: 1, goldfish: 1 } },
      { label: 'A few minutes, but I love to watch.', points: { goldfish: 3, turtle: 3, hamster: 1 } },
    ],
  },
  {
    id: 'home',
    prompt: 'Where do you live?',
    answers: [
      { label: 'A house with a garden.', points: { dog: 3, rabbit: 2, guineapig: 1 } },
      { label: 'A flat with a decent amount of room.', points: { cat: 3, rabbit: 1, budgie: 2, guineapig: 2 } },
      { label: 'A small flat or a single room.', points: { hamster: 3, goldfish: 2, budgie: 2, cat: 1 } },
      { label: 'Anywhere with a solid table for a big tank.', points: { goldfish: 3, turtle: 3 } },
    ],
  },
  {
    id: 'weekend',
    prompt: 'Your ideal weekend is…',
    answers: [
      { label: 'A long hike, rain or shine.', points: { dog: 3 } },
      { label: 'Sofa, blanket, a good film.', points: { cat: 3, rabbit: 1, guineapig: 1 } },
      { label: 'Building or decorating something.', points: { goldfish: 3, turtle: 2, hamster: 2 } },
      { label: 'Chatting and music all day.', points: { budgie: 3, guineapig: 1 } },
    ],
  },
  {
    id: 'cuddles',
    prompt: 'How do you feel about cuddles?',
    answers: [
      { label: 'Constant. I want a lap warmer.', points: { dog: 2, cat: 2, guineapig: 2, rabbit: 1 } },
      { label: "Lovely, on the pet's terms.", points: { cat: 3, rabbit: 3, budgie: 1 } },
      { label: 'A gentle hold now and then.', points: { hamster: 2, guineapig: 2, budgie: 2 } },
      { label: "I'm happy just watching.", points: { goldfish: 3, turtle: 3 } },
    ],
  },
  {
    id: 'years',
    prompt: 'How long a commitment are you ready for?',
    answers: [
      { label: 'A couple of years.', points: { hamster: 3 } },
      { label: 'Around five to ten years.', points: { guineapig: 3, rabbit: 2, budgie: 2 } },
      { label: 'Ten to fifteen years, or more.', points: { dog: 3, cat: 3, goldfish: 2, rabbit: 1 } },
      { label: "Decades. I'm in it for life.", points: { turtle: 4, cat: 1 } },
    ],
  },
  {
    id: 'noise',
    prompt: "It's 3am and there's a noise. You…",
    answers: [
      { label: 'Sleep through anything.', points: { hamster: 3, cat: 2 } },
      { label: 'Would rather it was quiet, please.', points: { turtle: 3, goldfish: 2, rabbit: 2 } },
      { label: "Don't mind a bit of chatter by day.", points: { budgie: 3, guineapig: 2 } },
      { label: 'Want a guard at the door.', points: { dog: 3 } },
    ],
  },
  {
    id: 'snack',
    prompt: 'Pick a snack to share (in spirit).',
    answers: [
      { label: 'Something crunchy and fresh.', points: { rabbit: 3, guineapig: 3 } },
      { label: 'Seeds and nuts.', points: { hamster: 3, budgie: 3 } },
      { label: "Whatever you're having!", points: { dog: 3, cat: 1 } },
      { label: "I'd rather sprinkle and watch.", points: { goldfish: 3, turtle: 2 } },
    ],
  },
]

/** Shown with the result: why this species suits the visitor, and one honest caution. */
export const QUIZ_RESULTS: Record<SpeciesId, { headline: string; why: string; remember: string }> = {
  cat: {
    headline: "You're a cat person!",
    why: 'You like affection that comes with a bit of independence, and a cosy evening sounds perfect to you.',
    remember: 'Cats live 12 to 18 years and still need daily play, even the aloof ones.',
  },
  dog: {
    headline: "You're a dog person!",
    why: 'You have time, energy and plenty of love to give, and you want a best friend to share every day with.',
    remember: 'Dogs need walks, training and company every single day for ten years or more.',
  },
  rabbit: {
    headline: 'A rabbit would suit you!',
    why: 'You are gentle and patient, and happy to earn trust slowly. A binky will make your whole week.',
    remember: 'Rabbits need room to run and a rabbit friend. They are not pets for a small hutch.',
  },
  hamster: {
    headline: 'A hamster would suit you!',
    why: 'You like a small, busy companion, and you are awake in the evening when the fun starts.',
    remember: 'They need a much bigger enclosure than most shops suggest, and they sleep all day.',
  },
  guineapig: {
    headline: 'Guinea pigs would suit you!',
    why: 'You enjoy chatty, gentle pets and a daily routine of vegetables and wheeks.',
    remember: 'Always keep at least two, and give them fresh veg rich in vitamin C every day.',
  },
  budgie: {
    headline: 'A budgie would suit you!',
    why: 'You love sound, colour and conversation, and you are around during the day to chat.',
    remember: 'Budgies need time to fly outside the cage every day, and plenty of company.',
  },
  goldfish: {
    headline: 'Goldfish would suit you!',
    why: 'You find calm in watching, and you like the idea of building a beautiful tank.',
    remember: 'They need a big filtered tank and a weekly water change. Never a bowl.',
  },
  turtle: {
    headline: 'A turtle would suit you!',
    why: 'You are patient, steady and ready for a very long friendship.',
    remember: 'Turtles can live for 40 years and need a large tank with heat and UVB light.',
  },
}
