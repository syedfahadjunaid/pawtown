import type { PetColors, SpeciesId, Tone } from '../types'

export interface SpeciesInfo {
  id: SpeciesId
  name: string
  plural: string
  /** Pastel colour family used for this species across the app. */
  tone: Tone
  /** The noise this species makes in the group chat. */
  sound: string
  tagline: string
  overview: string
  lifespan: string
  size: string
  active: string
  /** Each from 1 (little) to 5 (a lot). */
  commitment: { time: number; cost: number; space: number }
  goodFor: string
  quickTips: string[]
  diet: string[]
  avoid: string[]
  home: string[]
  grooming: string[]
  play: string[]
  health: string[]
  bodyLanguage: { sign: string; meaning: string }[]
  funFacts: string[]
  /** Default look, used for species icons and as the starting point for new pets. */
  colors: PetColors
}

export const SPECIES_ORDER: SpeciesId[] = [
  'cat',
  'dog',
  'rabbit',
  'hamster',
  'guineapig',
  'budgie',
  'goldfish',
  'turtle',
]

export const SPECIES: Record<SpeciesId, SpeciesInfo> = {
  cat: {
    id: 'cat',
    name: 'Cat',
    plural: 'Cats',
    tone: 'pink',
    sound: 'mrrp',
    tagline: 'Independent, curious and secretly very affectionate.',
    overview:
      'Cats are clever, clean and happy to entertain themselves, but they still need daily play, company and a safe home. Every cat has their own personality: some are lap cats, others prefer to love you from across the room.',
    lifespan: '12–18 years',
    size: '3.5–5.5 kg for most adults',
    active: 'Dawn and dusk',
    commitment: { time: 3, cost: 3, space: 2 },
    goodFor:
      "People who want a loving companion that doesn't need walks, and who are happy with affection on the cat's terms.",
    quickTips: [
      'Meat-based complete cat food and fresh water every day',
      'One litter tray per cat, plus one extra, scooped daily',
      'Two short play sessions a day keep a cat fit and happy',
    ],
    diet: [
      'Cats are obligate carnivores: they need a complete, meat-based cat food.',
      'Feed measured meals rather than a constantly full bowl, to avoid weight gain.',
      'Fresh water at all times. Many cats drink more from a wide bowl or fountain placed away from their food.',
      'Kittens need kitten food until about 12 months old.',
      'Treats should be a small part of the daily amount.',
    ],
    avoid: [
      'Onions, garlic, chives and leeks',
      'Chocolate, coffee and anything with caffeine',
      'Grapes and raisins',
      'Alcohol and raw bread dough',
      "Cow's milk: most adult cats can't digest lactose",
      'Lilies: even the pollen or vase water can cause kidney failure, so keep them out of the house',
      'Dog food as a main diet (it lacks the taurine cats need)',
    ],
    home: [
      'One litter tray per cat plus one extra, in quiet spots, scooped daily.',
      'Scratching posts tall and sturdy enough for a full stretch.',
      'High perches and hiding places: cats feel safe when they can watch from above.',
      'Secure windows and balconies, and keep toxic plants out of reach.',
      'A microchip, even for indoor cats.',
    ],
    grooming: [
      'Brush short-haired cats weekly and long-haired cats every day.',
      "Trim claws every few weeks if they don't wear down naturally.",
      'Dental care matters: ask your vet about brushing or dental diets.',
      'Cats rarely need baths. They do the washing themselves.',
    ],
    play: [
      'Two or more 10–15 minute play sessions a day with a wand toy or balls.',
      'Let them "catch" the toy at the end so the hunt feels finished.',
      'Puzzle feeders and cardboard boxes are cheap, brilliant enrichment.',
      'Rotate toys weekly so old ones feel new again.',
    ],
    health: [
      'Yearly vet check-ups, vaccinations and parasite control; neutering is recommended.',
      'Straining in the litter tray or passing no urine is an emergency, especially in male cats.',
      'See a vet if a cat stops eating for more than a day.',
      'Watch for hiding more than usual, weight loss, repeated vomiting or a big change in thirst.',
    ],
    bodyLanguage: [
      { sign: 'Slow blink', meaning: 'Trust and affection. Blink slowly back to say it too.' },
      { sign: 'Tail straight up', meaning: 'A friendly hello.' },
      { sign: 'Kneading with the paws', meaning: 'Content and comfortable.' },
      { sign: 'Ears flat or turned back', meaning: 'Scared or annoyed. Give them space.' },
      { sign: 'Tail swishing or thumping', meaning: 'Irritated. Petting time is over.' },
      { sign: 'Puffed-up tail', meaning: 'Frightened and trying to look bigger.' },
      { sign: 'Showing the belly', meaning: 'Trust. Not always an invitation to touch!' },
    ],
    funFacts: [
      'Cats sleep for 12 to 16 hours a day.',
      "A cat's nose print is as unique as a human fingerprint.",
      "Cats can't taste sweetness.",
      'Each ear can turn about 180 degrees, moved by more than 30 muscles.',
      'A group of cats is called a clowder.',
      'Adult cats meow mainly to talk to humans, not to each other.',
    ],
    colors: { fur: '#f7ab62', fur2: '#fff1dc', accent: '#ff9eb8', spots: true },
  },

  dog: {
    id: 'dog',
    name: 'Dog',
    plural: 'Dogs',
    tone: 'butter',
    sound: 'woof',
    tagline: "Loyal, playful and always thrilled you're home.",
    overview:
      'Dogs are social animals that bond closely with their family. They need daily exercise, training and company, and they repay it with endless enthusiasm. Needs vary a lot by breed and size, so choose a dog that matches your lifestyle.',
    lifespan: '10–13 years on average; small breeds often longer',
    size: 'From 2 kg to over 70 kg, depending on breed',
    active: 'Daytime, with you',
    commitment: { time: 5, cost: 4, space: 4 },
    goodFor:
      'Active people or families who are home a lot and want a companion for walks, play and training.',
    quickTips: [
      'Daily walks and play, matched to breed and age',
      'A complete dog food in measured portions',
      'Reward-based training and plenty of company',
    ],
    diet: [
      'A complete dog food suited to their age, size and activity level.',
      'Measure portions and keep treats to about 10% of daily calories.',
      'Fresh water always available.',
      'Puppies eat three to four small meals a day; most adults do well on two.',
      'Change foods gradually over a week to avoid an upset stomach.',
    ],
    avoid: [
      'Chocolate, coffee and caffeine',
      'Grapes, raisins and sultanas',
      'Xylitol (a sweetener in sugar-free gum, sweets and some peanut butters)',
      'Onions, garlic and chives',
      'Macadamia nuts',
      'Alcohol and raw bread dough',
      'Cooked bones, which can splinter',
    ],
    home: [
      'A comfy bed in a quiet spot that is always theirs.',
      'A secure garden or lead walks: check fences and gates.',
      'A collar with an ID tag, plus a microchip.',
      'Never leave a dog in a parked car, even on a mild day.',
      "Dogs are social: most shouldn't be left alone for more than about four hours.",
    ],
    grooming: [
      'Brush weekly; long or double coats need brushing most days.',
      'Bath every month or two, or when muddy, with dog shampoo.',
      'Trim nails when you can hear them click on the floor.',
      'Brush teeth regularly with dog toothpaste (never human toothpaste).',
      'Check ears and paws after walks.',
    ],
    play: [
      'Daily walks: from 30 minutes for small or older dogs to 2 hours for energetic breeds.',
      'Short, fun, reward-based training sessions keep their brain busy.',
      'Sniffing is exercise for the mind: let them explore on walks.',
      'Fetch, tug and puzzle toys prevent boredom.',
      'Socialise puppies gently with people, dogs and new places.',
    ],
    health: [
      'Yearly vet check-ups, vaccinations, and flea, tick and worm prevention.',
      'A swollen, hard belly with retching is an emergency (possible bloat).',
      'See a vet for vomiting or diarrhoea lasting more than a day, limping, or not eating.',
      'Heavy panting, drooling and weakness in warm weather can mean heatstroke.',
      'Keep them at a healthy weight: you should be able to feel their ribs easily.',
    ],
    bodyLanguage: [
      { sign: 'Play bow (front down, bottom up)', meaning: "Let's play!" },
      { sign: 'Loose, wiggly wag', meaning: 'Happy and relaxed.' },
      { sign: 'Stiff, high, fast wag', meaning: 'Alert or tense. Not always friendly.' },
      { sign: 'Yawning or licking lips when not tired or hungry', meaning: 'Feeling stressed or unsure.' },
      { sign: 'Tail tucked under', meaning: 'Scared or worried.' },
      { sign: 'Showing the whites of the eyes', meaning: 'Uncomfortable. Give them space.' },
      { sign: 'Leaning on you', meaning: 'Affection and trust.' },
    ],
    funFacts: [
      "A dog's nose print is unique, like a fingerprint.",
      'Dogs can smell at least 10,000 times better than humans.',
      'Dogs sweat mainly through their paw pads.',
      'Puppies are born deaf and with their eyes closed.',
      "The Basenji doesn't bark. It yodels.",
      'Dogs dream: twitching paws in their sleep are probably chasing something.',
    ],
    colors: { fur: '#f3c57c', fur2: '#dfa659', accent: '#6fc3df' },
  },

  rabbit: {
    id: 'rabbit',
    name: 'Rabbit',
    plural: 'Rabbits',
    tone: 'lilac',
    sound: 'thump',
    tagline: 'Gentle, clever and capable of pure airborne joy.',
    overview:
      'Rabbits are intelligent, social animals that can be litter trained and love to explore. They are not low-maintenance cage pets: they need space to run, a hay-based diet and the company of another rabbit.',
    lifespan: '8–12 years',
    size: '1–2.5 kg for small breeds; 6 kg or more for giants',
    active: 'Dawn and dusk',
    commitment: { time: 4, cost: 3, space: 4 },
    goodFor:
      'Patient, gentle people with space for free-roaming time. Better for calm homes than for small children who want to carry a pet around.',
    quickTips: [
      'Unlimited hay should make up most of the diet',
      'Space to run and hop every day, not just a hutch',
      'Rabbits are happiest with a bonded rabbit friend',
    ],
    diet: [
      'Unlimited fresh grass hay (such as timothy): about 85% of what they eat.',
      'A handful of fresh leafy greens every day.',
      'A small measured portion of plain pellets (not muesli-style mixes).',
      'Fresh water in a heavy bowl, changed daily.',
      'Carrots and fruit are sugary treats: a thin slice now and then.',
    ],
    avoid: [
      'Iceberg lettuce',
      'Chocolate, bread, biscuits and other human snacks',
      'Avocado',
      'Onions, garlic and leeks',
      'Rhubarb and raw potato',
      'Muesli-style mixes (they pick out the sugary bits)',
      'Sudden changes of diet',
    ],
    home: [
      'A large enclosure plus several hours of exercise in a rabbit-proofed space every day.',
      'Room to take at least three hops in a row and to stand fully upright.',
      'Solid flooring: wire floors hurt their feet.',
      'A litter tray filled with hay, plus hiding places and tunnels.',
      'Protect cables and houseplants from chewing.',
      'Keep them cool: rabbits struggle in heat above about 25°C.',
    ],
    grooming: [
      'Brush weekly, and daily during a moult.',
      'Trim nails every four to six weeks.',
      'Never bath a rabbit: it is very stressful and can be dangerous. Spot-clean instead.',
      'When lifting, always support the hindquarters, and never lift by the ears.',
    ],
    play: [
      'Daily free-roam time to run, dig and explore.',
      'Cardboard boxes, tunnels and willow toys to chew and throw.',
      'Hide greens in hay or paper to encourage foraging.',
      "Sit on the floor and let them come to you: that's how trust is built.",
    ],
    health: [
      'Not eating or no droppings for 12 hours is an emergency (gut stasis). See a vet straight away.',
      'Teeth grow constantly: hay keeps them worn down.',
      'Vaccinations and neutering are recommended; ask your vet what is needed where you live.',
      'Watch for a wet chin, a runny nose, a head tilt or a dirty bottom.',
    ],
    bodyLanguage: [
      { sign: 'Binky (a leap with a twist)', meaning: 'Pure happiness.' },
      { sign: 'Flopping onto their side', meaning: 'Completely relaxed.' },
      { sign: 'Thumping a back foot', meaning: 'Alarmed or annoyed.' },
      { sign: 'Soft tooth grinding while being stroked', meaning: 'Content, like a purr.' },
      { sign: 'Loud tooth grinding, hunched up', meaning: 'Pain. Call the vet.' },
      { sign: 'Rubbing their chin on things', meaning: 'Marking it as theirs.' },
      { sign: 'Nudging you with their nose', meaning: 'Pay attention to me, or move out of my way.' },
    ],
    funFacts: [
      'A happy rabbit jump is called a binky.',
      'Rabbits can see almost all the way around them without turning their head.',
      'Their teeth never stop growing.',
      "Rabbits can't vomit.",
      'A baby rabbit is called a kit.',
      'Rabbits can learn their name and simple tricks.',
    ],
    colors: { fur: '#f3e3d3', fur2: '#ffffff', accent: '#ffb3c7' },
  },

  hamster: {
    id: 'hamster',
    name: 'Hamster',
    plural: 'Hamsters',
    tone: 'peach',
    sound: 'squeak',
    tagline: 'A tiny night-shift athlete with very big cheeks.',
    overview:
      'Hamsters are small, busy and fascinating to watch. They sleep through the day and come alive in the evening, when they run, dig and stash food. They need far more space and deeper bedding than most shop cages provide.',
    lifespan: '2–3 years',
    size: '5–18 cm, depending on species',
    active: 'Evening and night',
    commitment: { time: 2, cost: 2, space: 2 },
    goodFor:
      'Night owls and patient older children (with adult help) who enjoy watching and gentle handling in the evening.',
    quickTips: [
      'A big enclosure with deep bedding for burrowing',
      'A solid wheel large enough to run with a straight back',
      'Let them sleep in the day; play in the evening',
    ],
    diet: [
      'A good-quality hamster mix or pellets as the base.',
      'Small pieces of fresh vegetables such as cucumber, carrot or broccoli.',
      'A little protein now and then: a bit of boiled egg or a mealworm.',
      'Fresh water from a bottle or bowl, changed daily.',
      'Scatter food in the bedding so they can forage, and check their stashes for fresh food going off.',
    ],
    avoid: [
      'Citrus fruits',
      'Onions and garlic',
      'Chocolate and sweets',
      'Bitter almonds and raw beans',
      'Sticky foods that can get stuck in cheek pouches',
      'Sugary fruit for dwarf hamsters, which are prone to diabetes',
    ],
    home: [
      'Give as much floor space as you can: welfare groups suggest at least 100 × 50 cm.',
      'Bedding at least 15–20 cm deep so they can build burrows.',
      'A solid-surface wheel big enough for a straight back (about 28 cm for a Syrian).',
      'Hides, tunnels, chew toys and a sand bath.',
      'Syrian hamsters must live alone: they fight if housed together.',
      'Keep the enclosure out of direct sun and away from draughts and loud speakers.',
    ],
    grooming: [
      'Hamsters keep themselves clean.',
      'Offer a sand bath (not dust) for rolling in.',
      'Never bath a hamster in water.',
      'Spot-clean daily and change part of the bedding at a time, so their home still smells familiar.',
    ],
    play: [
      'A hamster can run several kilometres a night on their wheel.',
      'Evening time in a secure playpen with boxes and tubes.',
      'Handle low over a soft surface: they are quick and can jump.',
      "Don't wake a sleeping hamster. A startled hamster may nip.",
    ],
    health: [
      'A wet, dirty bottom with low energy ("wet tail") is urgent: see a vet the same day.',
      'Teeth grow constantly, so give safe things to chew.',
      'Check for lumps, weight loss, sticky eyes or noisy breathing.',
      'A cold room can send a hamster into a deep, sleep-like torpor. Warm them gently and call a vet.',
    ],
    bodyLanguage: [
      { sign: 'Stuffing cheek pouches', meaning: 'Collecting food to hide later. Completely normal.' },
      { sign: 'Standing on hind legs', meaning: 'Curious or alert.' },
      { sign: 'Yawning and stretching', meaning: 'Relaxed and comfortable.' },
      { sign: 'Freezing in place', meaning: 'Listening for danger.' },
      { sign: 'Squeaking or chattering teeth', meaning: 'Annoyed or scared. Leave them be.' },
      { sign: 'Chewing the bars', meaning: 'Bored or short of space.' },
    ],
    funFacts: [
      'Their cheek pouches stretch all the way back to their shoulders.',
      'The name comes from the German word "hamstern", meaning to hoard.',
      'A hamster can run up to about 9 km in a single night.',
      'Their teeth never stop growing.',
      'Hamsters are born hairless with their eyes closed.',
      'Syrian hamsters are loners and prefer their own company.',
    ],
    colors: { fur: '#f2b47e', fur2: '#fff6ea', accent: '#ffb3c7' },
  },

  guineapig: {
    id: 'guineapig',
    name: 'Guinea pig',
    plural: 'Guinea pigs',
    tone: 'mint',
    sound: 'wheek',
    tagline: 'Chatty, gentle and powered entirely by vegetables.',
    overview:
      "Guinea pigs are sociable, talkative rodents that rarely bite and love routine. They need a friend of their own kind, lots of floor space and vitamin C every day, because their bodies can't make it.",
    lifespan: '5–8 years',
    size: '20–30 cm long; 700 g to 1.2 kg',
    active: 'Day and evening, in short bursts',
    commitment: { time: 3, cost: 3, space: 3 },
    goodFor: 'Families who want gentle, daytime pets that enjoy being talked to and hand-fed.',
    quickTips: [
      'Unlimited hay plus fresh veg rich in vitamin C every day',
      'Always keep at least two together',
      'A large floor area matters more than height',
    ],
    diet: [
      'Unlimited grass hay, available all day.',
      'About a cup of fresh vegetables per guinea pig daily. Bell pepper is a great source of vitamin C.',
      'A small portion of plain guinea pig pellets with added vitamin C.',
      'Fresh water, changed daily.',
      'Fruit is a treat: a small piece once or twice a week.',
    ],
    avoid: [
      'Potatoes and potato peelings',
      'Onions, garlic and leeks',
      'Rhubarb and avocado',
      'Chocolate, bread and dairy',
      'Iceberg lettuce',
      'Seeds and nuts (a choking risk)',
      'Rabbit food, which has no added vitamin C',
    ],
    home: [
      'Never keep one alone: a pair or small group is a must.',
      'A large, single-level floor area: about 120 × 60 cm or more for two.',
      'Solid flooring with soft bedding such as paper or fleece.',
      'At least one hidey-house per guinea pig, plus tunnels.',
      'A steady room temperature of roughly 18–24°C, away from draughts and direct sun.',
    ],
    grooming: [
      'Brush short coats weekly and long coats every day.',
      'Trim nails about once a month.',
      'Baths are rarely needed.',
      'Weigh them weekly: weight loss is often the first sign of illness.',
    ],
    play: [
      'Daily floor time in a safe, enclosed space.',
      'Tunnels, paper bags and piles of hay to run through.',
      "No exercise wheels or balls: they can injure a guinea pig's back.",
      'Hand-feeding veg is the fastest way to make friends.',
    ],
    health: [
      'Not eating is an emergency for a guinea pig. See a vet quickly.',
      'Too little vitamin C causes scurvy: sore joints, a rough coat and low energy.',
      'Watch for crusty eyes, wheezing, drooling or a wet chin.',
      'Teeth grow constantly, so hay is essential.',
    ],
    bodyLanguage: [
      { sign: 'Wheeking (a loud whistle)', meaning: 'Excited, usually about food.' },
      { sign: 'Popcorning (sudden jumps in the air)', meaning: 'Joy!' },
      { sign: 'Low, relaxed purr', meaning: 'Content.' },
      { sign: 'Short, high purr with a stiff body', meaning: 'Annoyed or uneasy.' },
      { sign: 'Chattering teeth', meaning: 'Back off.' },
      { sign: 'Rumbling while swaying the hips', meaning: 'Showing who is boss, or flirting.' },
      { sign: 'Freezing in place', meaning: 'Startled by a sound.' },
    ],
    funFacts: [
      "Guinea pigs aren't pigs and don't come from Guinea. They come from the Andes in South America.",
      'Babies are born with fur, open eyes and a full set of teeth.',
      'Their happy jumps are called popcorning.',
      'They have four toes on their front feet and three on the back.',
      'In Switzerland it is against the law to keep just one, because they get lonely.',
      'They sleep in short naps, often with their eyes open.',
    ],
    colors: { fur: '#c98a5e', fur2: '#f6e3cf', accent: '#ffb3c7', spots: true },
  },

  budgie: {
    id: 'budgie',
    name: 'Budgie',
    plural: 'Budgies',
    tone: 'sky',
    sound: 'chirp',
    tagline: 'A small, bright chatterbox with a big personality.',
    overview:
      'Budgies (budgerigars) are small parrots from Australia. They are clever, social and can learn to mimic words. A budgie needs company, time out of the cage to fly, and a varied diet, not just seed.',
    lifespan: '5–10 years, sometimes up to 15',
    size: 'About 18 cm long; 30–40 g',
    active: 'Daytime',
    commitment: { time: 3, cost: 2, space: 2 },
    goodFor: 'People who are home during the day and enjoy a talkative, interactive pet.',
    quickTips: [
      'Pellets, seed and fresh vegetables, not seed alone',
      'Daily flying time in a safe room',
      'Keep them away from kitchen fumes and non-stick pans',
    ],
    diet: [
      'A mix of quality pellets and seed.',
      'Fresh vegetables every day: leafy greens, carrot, broccoli.',
      'A little fruit as a treat.',
      'A cuttlebone or mineral block for calcium.',
      'Fresh water daily.',
      'Millet spray is a favourite treat and great for training.',
    ],
    avoid: [
      'Avocado (toxic to birds)',
      'Chocolate, caffeine and alcohol',
      'Onions and garlic',
      'Apple pips and fruit stones',
      'Salty or sugary human snacks',
      'Fumes from non-stick pans, aerosols, smoke and scented candles: these can be deadly to birds',
    ],
    home: [
      'A wide cage with horizontal bars: width matters more than height.',
      'Natural wood perches of different thicknesses to exercise the feet.',
      'Toys to chew, ring and swing on, rotated regularly.',
      'A place away from the kitchen, draughts and direct sun.',
      '10–12 hours of quiet darkness to sleep.',
      'Budgies are flock birds: keep a pair, or give lots of daily company.',
    ],
    grooming: [
      'Offer a shallow dish of water or a gentle mist to bathe in a few times a week.',
      'They preen their own feathers.',
      'Ask a vet about nails or a beak that look overgrown.',
      'Clean food and water dishes daily and the cage weekly.',
    ],
    play: [
      'Daily flying time in a bird-safe room: windows covered, fans off, other pets out.',
      'Foraging toys, bells, swings and ladders.',
      'Talk to them often: budgies learn words through repetition.',
      'Short, gentle training sessions with millet build trust.',
    ],
    health: [
      'Birds hide illness, so act quickly on small changes.',
      'Staying fluffed up, a tail that bobs with each breath, or sitting on the cage floor mean a vet visit now.',
      'Watch for changes in droppings, appetite or voice.',
      'Find a vet who treats birds before you need one.',
    ],
    bodyLanguage: [
      { sign: 'Grinding the beak softly', meaning: 'Sleepy and content.' },
      { sign: 'Chattering and singing', meaning: 'Happy.' },
      { sign: 'Head bobbing', meaning: 'Excited or showing off.' },
      { sign: 'Standing on one foot, fluffed a little', meaning: 'Relaxed and comfortable.' },
      { sign: 'A quick fluff and shake', meaning: 'Releasing tension, like a stretch.' },
      { sign: 'Feathers held tight, leaning away', meaning: 'Scared.' },
      { sign: 'Wings held away from the body, beak open', meaning: 'Too hot.' },
    ],
    funFacts: [
      'A budgie named Puck knew 1,728 words, a world record.',
      'Wild budgies are green and yellow and live in huge flocks in Australia.',
      'They can turn their head about 180 degrees.',
      'Budgies can see ultraviolet light.',
      'The coloured patch above the beak is called the cere.',
      "A budgie's heart beats more than 300 times a minute.",
    ],
    colors: { fur: '#9ad67a', fur2: '#ffe680', accent: '#8fb8ff', spots: true },
  },

  goldfish: {
    id: 'goldfish',
    name: 'Goldfish',
    plural: 'Goldfish',
    tone: 'sky',
    sound: 'blub',
    tagline: 'Calm, curious and far cleverer than people think.',
    overview:
      'Goldfish are peaceful to watch and can live for well over a decade. They are not bowl pets: they grow large, produce a lot of waste and need a big, filtered tank with clean, cool water.',
    lifespan: '10–15 years, and often longer with good care',
    size: '15–20 cm for fancy types; common goldfish can pass 30 cm',
    active: 'Daytime',
    commitment: { time: 2, cost: 3, space: 3 },
    goodFor: 'People who enjoy a calm, beautiful tank and are happy to do a weekly water change.',
    quickTips: [
      'A large filtered tank, never a bowl',
      'Feed small amounts: overfeeding is the most common mistake',
      'Change about a quarter of the water every week',
    ],
    diet: [
      'Quality goldfish pellets or flakes as the main food. Sinking pellets suit fancy goldfish.',
      'Feed once or twice a day, only as much as they finish in about two minutes.',
      'Add variety: shelled peas, blanched leafy greens, and daphnia or bloodworms now and then.',
      "Remove uneaten food so it doesn't foul the water.",
    ],
    avoid: [
      'Overfeeding: it is the most common mistake',
      'Bread, crackers and other human food',
      'Tropical fish food as a long-term diet',
      'Feeding extra because they "look hungry": goldfish always look hungry',
    ],
    home: [
      'A large filtered tank: roughly 75 litres for one fancy goldfish and about 40 litres more for each extra fish.',
      'Common and comet goldfish grow big and do best in very large tanks or ponds.',
      'Cycle the tank before adding fish, so helpful bacteria can break down waste.',
      'Treat tap water with dechlorinator.',
      'Cool water, around 18–24°C: usually no heater needed.',
      'Smooth gravel or sand and decorations without sharp edges, plus a lid.',
    ],
    grooming: [
      'No grooming needed: clean water is their grooming.',
      'Change 25–30% of the water every week.',
      'Vacuum the gravel with a siphon as you go.',
      'Rinse filter sponges in old tank water, never under the tap.',
      'Test for ammonia and nitrite (both should be zero).',
    ],
    play: [
      'Give plenty of open swimming space.',
      'Plants (real or silk) and caves to explore.',
      'Goldfish learn feeding times and can be taught to follow a finger or swim through a hoop.',
      'They are social: a second goldfish is good company if the tank is big enough.',
    ],
    health: [
      'Most illness starts with poor water, so test the water first.',
      'Gasping at the surface can mean low oxygen or poor water quality.',
      'Watch for white spots, clamped fins, red streaks or sitting at the bottom all day.',
      'Trouble staying level in the water can be a swim bladder problem, often linked to feeding.',
    ],
    bodyLanguage: [
      { sign: 'Wiggling at the front glass', meaning: 'They recognise you, and they are hoping for food.' },
      { sign: 'Sifting through the gravel', meaning: 'Normal foraging.' },
      { sign: 'Hovering quietly near the bottom at night', meaning: 'Sleeping. Fish have no eyelids.' },
      { sign: 'Gasping at the surface', meaning: 'Low oxygen or poor water. Test and change the water.' },
      { sign: 'Fins held tight against the body', meaning: 'Feeling unwell or stressed.' },
      { sign: 'Rubbing against objects', meaning: 'Irritated skin, possibly parasites.' },
    ],
    funFacts: [
      'Goldfish remember things for months, not three seconds.',
      'They have no stomach, so food passes straight through the gut.',
      'Goldfish have no eyelids and sleep with their eyes open.',
      'They can learn to tell different people apart.',
      'Goldfish were first kept as pets in China about a thousand years ago.',
      'The oldest known goldfish, Tish, lived to 43.',
    ],
    colors: { fur: '#ff9d5c', fur2: '#ffd08a', accent: '#ff8fa8', spots: true },
  },

  turtle: {
    id: 'turtle',
    name: 'Turtle',
    plural: 'Turtles',
    tone: 'mint',
    sound: 'blink',
    tagline: 'Slow, steady and in it for the very long run.',
    overview:
      'Pet turtles such as red-eared sliders spend most of their time in water and come out to bask. They can live for decades and need a large tank, a strong filter, heat and UVB light. (Land tortoises have different needs.)',
    lifespan: '20–40 years or more',
    size: '15–30 cm shell length for sliders',
    active: 'Daytime',
    commitment: { time: 3, cost: 4, space: 4 },
    goodFor: 'Calm, committed keepers who like building a habitat and watching, more than cuddling.',
    quickTips: [
      'A big tank with a strong filter and a dry basking spot',
      'UVB light and a heat lamp are essential, not optional',
      'Wash hands after handling: turtles can carry Salmonella',
    ],
    diet: [
      'Quality turtle pellets as a base.',
      'Leafy greens and water plants. Adults eat more plants than young turtles.',
      'Insects, shrimp or small fish now and then; juveniles need more protein.',
      'A cuttlebone or calcium supplement for a strong shell.',
      'Feed in the water: aquatic turtles need water to swallow.',
      'Adults usually eat every two or three days.',
    ],
    avoid: [
      'Iceberg lettuce (almost no nutrients)',
      'Too much spinach, which blocks calcium',
      'Processed human food, bread and dairy',
      'Raw meat from the kitchen',
      'Lots of fruit',
      'Wild-caught insects that may carry pesticides',
    ],
    home: [
      'A large tank: a common rule is about 40 litres of water for every 2.5 cm of shell.',
      'A powerful filter. Turtles are messy.',
      'A basking platform where they can get completely dry.',
      'A heat lamp for a basking spot of about 30–32°C.',
      'A UVB lamp for healthy shell and bones; replace the bulb as the maker advises.',
      'Water kept at about 24–27°C with a guarded heater.',
    ],
    grooming: [
      'No brushing needed.',
      'Shell plates (scutes) shed in thin layers as they grow: this is normal.',
      'Never paint or oil the shell.',
      'Change part of the water weekly and clean the filter regularly.',
      'Always wash your hands after touching a turtle or its tank.',
    ],
    play: [
      'Deep, open water for swimming.',
      'Basking is their favourite activity. Let them enjoy it.',
      'Add live plants, floating logs and things to explore.',
      'Offer food in different ways, such as floating greens to chase.',
      'Handle only when needed: most turtles prefer to be watched.',
    ],
    health: [
      'A soft or misshapen shell points to a lack of UVB or calcium.',
      'Swollen or closed eyes can mean a vitamin A problem.',
      'Bubbles from the nose or swimming lopsided can mean a chest infection.',
      'White, soft or smelly patches on the shell need a vet.',
      'Find a vet who treats reptiles.',
    ],
    bodyLanguage: [
      { sign: 'Basking with legs stretched out', meaning: 'Relaxed and soaking up warmth.' },
      { sign: 'Pulling into the shell', meaning: 'Scared. Give them time.' },
      { sign: 'Swimming to the glass when you arrive', meaning: 'They know you, and probably expect food.' },
      { sign: 'Fluttering front claws', meaning: "A slider's courtship or show-off display." },
      { sign: 'A hiss when picked up', meaning: 'Startled: it is air leaving the lungs as they tuck in.' },
      { sign: 'Never basking, or basking all day', meaning: 'Something may be wrong with temperature or health.' },
    ],
    funFacts: [
      "A turtle's shell is part of its skeleton, so it can never climb out of it.",
      'Turtles can feel touch through their shell.',
      'Turtles have been around for more than 200 million years.',
      'They have no teeth, just a sharp beak.',
      'For many turtles, the temperature of the nest decides whether babies are male or female.',
      'Some turtles can take in oxygen through their rear end while resting underwater in winter.',
    ],
    colors: { fur: '#a9d58a', fur2: '#6fae7b', accent: '#ff8f7a', spots: true },
  },
}

/** Every fun fact with its species, for the "fact of the day" card. */
export const ALL_FACTS: { species: SpeciesId; fact: string }[] = SPECIES_ORDER.flatMap((id) =>
  SPECIES[id].funFacts.map((fact) => ({ species: id, fact })),
)
