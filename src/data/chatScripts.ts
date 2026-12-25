import type { SpeciesId, Vibe } from '../types'

/** Who can play a role. Leave both empty for "anyone". */
export interface RoleSpec {
  species?: SpeciesId[]
  vibe?: Vibe[]
}

/**
 * A scripted conversation.
 *
 * Lines are [role, text]. In the text, {A} becomes the name of the pet cast as
 * role A, and {A.sound} becomes the noise that pet's species makes.
 */
export interface Script {
  id: string
  topic: string
  /** Only play in these rooms. Leave out to allow every room. */
  rooms?: string[]
  roles: Record<string, RoleSpec>
  lines: [role: string, text: string][]
}

const ANY: RoleSpec = {}
const CAT: RoleSpec = { species: ['cat'] }
const DOG: RoleSpec = { species: ['dog'] }

export const SCRIPTS: Script[] = [
  // ───────────── Cats ─────────────
  {
    id: 'red-dot',
    topic: 'The red dot',
    roles: { A: CAT, B: ANY },
    lines: [
      ['A', 'URGENT. The red dot is back.'],
      ['B', 'The what?'],
      ['A', 'The red dot. On the wall. I have hunted it for three years.'],
      ['B', 'Have you ever caught it?'],
      ['A', '…That is a rude question, {B}.'],
      ['A', "It's behind you right now, by the way. 🔴"],
    ],
  },
  {
    id: 'the-box',
    topic: 'The box',
    roles: { A: CAT, B: ANY },
    lines: [
      ['A', 'A new box arrived today.'],
      ['B', 'Ooh, what was inside?'],
      ['A', 'Irrelevant. I am inside now.'],
      ['B', 'Is it comfortable?'],
      ['A', 'It is two sizes too small. It is perfect.'],
    ],
  },
  {
    id: 'gravity-research',
    topic: 'Gravity research',
    roles: { A: CAT, B: ANY },
    lines: [
      ['A', 'Science update: I pushed a glass off the table.'],
      ['B', 'Why?'],
      ['A', 'To check that gravity still works.'],
      ['B', 'And?'],
      ['A', "It does. I'll check again tomorrow. Science never rests."],
    ],
  },
  {
    id: 'keyboard',
    topic: 'Working from home',
    roles: { A: CAT, B: ANY },
    lines: [
      ['A', 'I helped the human with work today.'],
      ['B', 'How?'],
      ['A', 'I sat on the keyboard and sent "ggggggggggggg" to their boss.'],
      ['B', 'Was that… helpful?'],
      ['A', 'They got a meeting called "quick chat". So yes, I think it went well.'],
    ],
  },
  {
    id: 'the-carrier',
    topic: 'The carrier',
    roles: { A: CAT, B: ANY },
    lines: [
      ['A', 'The carrier came out of the cupboard this morning.'],
      ['B', "Maybe you're going on holiday!"],
      ['A', "I've been in that carrier nine times. It has never once been a holiday."],
      ['B', 'The vet does give treats, though.'],
      ['A', 'They also give thermometers, {B}.'],
    ],
  },
  {
    id: 'song-of-my-people',
    topic: 'The song of my people',
    roles: { A: CAT, B: ANY },
    lines: [
      ['A', 'Tonight at 4am I shall perform the song of my people.'],
      ['B', 'Could you perform it at 4pm instead?'],
      ['A', 'The acoustics in the hallway are best at 4am.'],
      ['B', 'The human needs to sleep.'],
      ['A', 'The human needs CULTURE.'],
    ],
  },
  {
    id: 'sofa-negotiations',
    topic: 'Sofa negotiations',
    roles: { A: CAT, B: DOG },
    lines: [
      ['B', 'Hi {A}! Can I sit on the sofa with you?'],
      ['A', 'The sofa is full.'],
      ['B', 'But you are only using one cushion?'],
      ['A', 'I am using all of them. Emotionally.'],
      ['B', 'Ok! I will sit on the floor and look at you lovingly.'],
      ['A', '…Fine. You may have the end cushion. Do not wag near me.'],
    ],
  },
  {
    id: 'fetch-explained',
    topic: 'Fetch, explained',
    roles: { A: DOG, B: CAT },
    lines: [
      ['A', '{B}! The human threw the ball and I brought it back and they threw it AGAIN!'],
      ['B', 'So they keep losing it, and you keep fixing their mistake.'],
      ['A', '…I never thought about it like that.'],
      ['B', "You're doing unpaid work, {A}."],
      ['A', 'They say "good dog" though!!'],
      ['B', 'Hm. That is decent pay.'],
    ],
  },
  {
    id: 'tv-doorbell',
    topic: 'The doorbell',
    roles: { A: DOG, B: CAT },
    lines: [
      ['A', 'DOORBELL DOORBELL DOORBELL'],
      ['B', 'It was on the TV.'],
      ['A', 'THE TV HAS A DOOR??'],
      ['B', 'Go back to sleep, {A}.'],
    ],
  },
  {
    id: 'staring-contest',
    topic: 'Staring contest',
    roles: { A: CAT, B: { species: ['turtle', 'goldfish'] } },
    lines: [
      ['A', 'Staring contest. You and me. Now.'],
      ['B', 'Ok.'],
      ['A', '…'],
      ['B', '…'],
      ['A', 'How are you not blinking?!'],
      ['B', "I wasn't playing. This is just my face."],
    ],
  },
  {
    id: 'tank-tv',
    topic: 'Tank TV',
    roles: { A: { species: ['goldfish'] }, B: CAT },
    lines: [
      ['B', "Good evening, {A}. I'm just here to watch."],
      ['A', 'You sit there every night.'],
      ['B', 'You are my favourite show.'],
      ['A', 'Is it a cooking show?'],
      ['B', '…No comment.'],
      ['A', "I'm telling the human."],
    ],
  },
  {
    id: 'just-looking',
    topic: 'Just looking',
    roles: { A: { species: ['hamster'] }, B: CAT },
    lines: [
      ['A', "{B}, you've been sitting next to my cage for an hour."],
      ['B', "I'm just admiring you."],
      ['A', 'You licked your lips.'],
      ['B', 'They were dry.'],
      ['A', "I'm going into my tunnel now. Goodnight."],
    ],
  },

  // ───────────── Dogs ─────────────
  {
    id: 'the-w-word',
    topic: 'Someone said the W word',
    roles: { A: DOG, B: ANY },
    lines: [
      ['A', 'DID SOMEONE SAY WALK'],
      ['B', 'Nobody said walk, {A}.'],
      ['A', 'YOU JUST SAID IT'],
      ['A', 'walk walk walk walk walk 🐾'],
      ['B', 'I regret everything.'],
      ['A', "I'll get the lead!! Meet you at the door!!"],
    ],
  },
  {
    id: 'the-daily-intruder',
    topic: 'The daily intruder',
    roles: { A: DOG, B: ANY },
    lines: [
      ['A', 'ALERT. A stranger came to the door again today.'],
      ['B', 'The postman?'],
      ['A', 'He comes EVERY day. I bark. He leaves. I am undefeated.'],
      ['B', "He leaves because he's finished delivering the post."],
      ['A', 'He leaves because of ME, {B}. Let me have this.'],
    ],
  },
  {
    id: 'mysterious-follower',
    topic: 'The mysterious follower',
    roles: { A: DOG, B: ANY },
    lines: [
      ['A', 'Something has been following me all day.'],
      ['B', 'What does it look like?'],
      ['A', "Fluffy. Fast. It's always right behind me."],
      ['B', "{A}. That's your tail."],
      ['A', '…I KNEW it looked familiar.'],
    ],
  },
  {
    id: 'squirrel',
    topic: 'SQUIRREL',
    roles: { A: DOG, B: ANY },
    lines: [
      ['A', 'So I was telling you about my day and— SQUIRREL'],
      ['B', 'Where?'],
      ['A', 'Gone now. Anyway, what was I saying?'],
      ['B', 'You were telling me about your d—'],
      ['A', 'SQUIRREL'],
    ],
  },
  {
    id: 'the-look',
    topic: 'The Look',
    roles: { A: DOG, B: ANY },
    lines: [
      ['B', '{A}, how did you get a piece of chicken?'],
      ['A', 'I used The Look.'],
      ['B', "What's The Look?"],
      ['A', 'Big eyes. Head tilt. One tiny sigh.'],
      ['B', 'And that works?'],
      ['A', 'Every. Single. Time.'],
    ],
  },
  {
    id: 'garden-rules',
    topic: 'Garden rules',
    roles: { A: { species: ['rabbit'] }, B: DOG },
    lines: [
      ['B', '{A}! Want to play chase?'],
      ['A', 'Who chases who?'],
      ['B', 'I chase you!'],
      ['A', 'And then?'],
      ['B', 'Then you chase me!'],
      ['A', 'I accept. But if you step on the dandelions, I will thump.'],
    ],
  },

  // ───────────── Small pets ─────────────
  {
    id: 'feelings-rabbit',
    topic: 'A binky report',
    roles: { A: { species: ['rabbit'] }, B: ANY },
    lines: [
      ['A', 'I did a binky today.'],
      ['B', 'A what?'],
      ['A', "A jump with a twist in the middle. It happens when the happiness doesn't fit inside the rabbit."],
      ['B', "That's the cutest thing I've ever heard."],
      ['A', 'Thank you. I also thumped at a leaf. It was looking at me.'],
    ],
  },
  {
    id: 'carrot-stereotype',
    topic: 'About the carrots',
    roles: { A: { species: ['rabbit'] }, B: ANY },
    lines: [
      ['B', '{A}, do you want my carrot?'],
      ['A', 'Carrots are actually a treat for rabbits, not a main meal. Too much sugar.'],
      ['B', 'Oh! Sorry. So… no?'],
      ['A', "I didn't say no. I said TREAT. Hand it over."],
    ],
  },
  {
    id: 'night-gym',
    topic: 'Night shift at the gym',
    roles: { A: { species: ['hamster'] }, B: ANY },
    lines: [
      ['A', 'Just finished four kilometres on the wheel 💪'],
      ['B', 'Where were you going?'],
      ['A', 'Nowhere. Fast.'],
      ['B', 'And tomorrow?'],
      ['A', 'Same place. Faster.'],
    ],
  },
  {
    id: 'storage-solutions',
    topic: 'Storage solutions',
    roles: { A: { species: ['hamster'] }, B: ANY },
    lines: [
      ['B', '{A}, your cheeks look… bigger than usual.'],
      ['A', 'mmf mmf mmffh'],
      ['B', 'Are you hiding snacks in there?'],
      ['A', "*empties cheeks* Eleven sunflower seeds and half a cracker. It's called SAVINGS."],
      ['B', "That's actually impressive."],
    ],
  },
  {
    id: 'fridge-door',
    topic: 'The fridge door',
    roles: { A: { species: ['guineapig'] }, B: ANY },
    lines: [
      ['A', 'WHEEK WHEEK WHEEK'],
      ['B', "What?! What's wrong?!"],
      ['A', 'I heard the fridge open.'],
      ['B', "…That's it?"],
      ['A', 'It could be lettuce, {B}. LETTUCE.'],
      ['A', 'wheek. (in case they forgot)'],
    ],
  },
  {
    id: 'popcorning',
    topic: 'Popcorning',
    roles: { A: { species: ['guineapig'] }, B: ANY },
    lines: [
      ['B', '{A}, why are you bouncing?'],
      ['A', "It's called popcorning! It's what guinea pigs do when we're happy."],
      ['B', 'What are you happy about?'],
      ['A', 'The hay was fluffed today. FLUFFED, {B}.'],
      ['B', 'I wish anything made me as happy as hay makes you.'],
    ],
  },
  {
    id: 'fluffy-not-round',
    topic: 'Fluffy, not round',
    roles: { A: { species: ['cat', 'hamster', 'guineapig', 'rabbit'] }, B: ANY },
    lines: [
      ['A', 'The vet said I need to lose a little weight.'],
      ['B', 'Oh no. How do you feel about that?'],
      ['A', "I'm not round. I'm fluffy."],
      ['B', 'The scales said—'],
      ['A', 'The scales are fluffy too.'],
    ],
  },

  // ───────────── Feathers, fins and shells ─────────────
  {
    id: 'window-news',
    topic: 'Window news',
    roles: { A: { species: ['budgie'] }, B: ANY },
    lines: [
      ['A', 'BREAKING NEWS from the window 📰'],
      ['A', "The pigeon is back. And he's with a DIFFERENT pigeon."],
      ['B', 'How is that news?'],
      ['A', '{B}, please. This is the biggest story of the week.'],
      ['B', 'What happened last week?'],
      ['A', 'A leaf fell. I covered it live for two hours.'],
    ],
  },
  {
    id: 'new-sound',
    topic: 'A new sound',
    roles: { A: { species: ['budgie'] }, B: ANY },
    lines: [
      ['A', 'I learned a new sound today.'],
      ['B', 'Oh nice, what is it?'],
      ['A', 'The microwave beep.'],
      ['B', 'Why would you—'],
      ['A', 'BEEP BEEP BEEP. The human has stood up four times. I am very powerful.'],
    ],
  },
  {
    id: 'handsome-stranger',
    topic: 'The handsome stranger',
    roles: { A: { species: ['budgie'] }, B: ANY },
    lines: [
      ['A', "There's a very good-looking bird living in my cage."],
      ['B', "{A}, that's a mirror."],
      ['A', "He agrees with everything I say. He's wonderful."],
      ['B', "It's YOU."],
      ['A', "Then I'm wonderful. Even better."],
    ],
  },
  {
    id: 'memory-myth',
    topic: 'The three-second myth',
    roles: { A: { species: ['goldfish'] }, B: ANY },
    lines: [
      ['B', '{A}, is it true goldfish only remember things for three seconds?'],
      ['A', "That's a myth, actually! We remember things for months."],
      ['B', 'Oh! Sorry.'],
      ['A', 'For example, I remember that you owe me a treat from March.'],
      ['B', "I… don't think that happened."],
      ['A', 'blub. I remember it clearly.'],
    ],
  },
  {
    id: 'water-neighbours',
    topic: 'Water neighbours',
    roles: { A: { species: ['goldfish'] }, B: { species: ['turtle'] } },
    lines: [
      ['A', "{B}, what's it like out there? On the… dry?"],
      ['B', 'Warm. There is a rock.'],
      ['A', 'Wow. A rock.'],
      ['B', 'You have rocks too.'],
      ['A', 'Yes, but mine are wet. Yours sounds exotic.'],
    ],
  },
  {
    id: 'running-late',
    topic: 'Running late',
    roles: { A: { species: ['turtle'] }, B: ANY },
    lines: [
      ['B', '{A}, are you coming to the garden party?'],
      ['A', 'On my way.'],
      ['B', 'You said that an hour ago.'],
      ['A', 'I have travelled almost one metre. Please respect my journey.'],
      ['B', "We'll save you a strawberry."],
      ['A', 'Now I will hurry. Slightly.'],
    ],
  },
  {
    id: 'words-of-wisdom',
    topic: 'Words of wisdom',
    roles: { A: { species: ['turtle'] }, B: ANY },
    lines: [
      ['B', "{A}, you're the oldest one here. Any life advice?"],
      ['A', 'Yes.'],
      ['A', 'Find a warm rock.'],
      ['A', 'Sit on it.'],
      ['B', '…Is that all?'],
      ['A', 'You would be amazed how many problems that solves.'],
    ],
  },

  // ───────────── Shared worries ─────────────
  {
    id: 'floor-monster',
    topic: 'The loud floor monster',
    roles: { A: { species: ['cat', 'dog', 'rabbit', 'guineapig'] }, B: ANY },
    lines: [
      ['A', 'The loud floor monster is out of its cupboard again.'],
      ['B', 'The vacuum?'],
      ['A', 'Do NOT say its name.'],
      ['B', 'It only eats crumbs, you know.'],
      ['A', "That's what it WANTS you to think. I'll be under the bed."],
    ],
  },
  {
    id: 'the-b-word',
    topic: 'The B word',
    roles: { A: { species: ['cat', 'dog'] }, B: ANY },
    lines: [
      ['A', "They're running water upstairs. I don't like it."],
      ['B', "Maybe it's for the human?"],
      ['A', 'Then why did they just say my name in THE VOICE?'],
      ['B', 'Oh no. The sing-song voice?'],
      ['A', "I'm going to become very flat and very hard to lift."],
    ],
  },
  {
    id: '3am-zoomies',
    topic: 'The 3am zoomies',
    rooms: ['kitchen'],
    roles: { A: { species: ['cat', 'hamster'] }, B: ANY },
    lines: [
      ['A', "It's 3am. You know what that means."],
      ['B', 'Sleeping?'],
      ['A', 'Running up and down the hallway at full speed for no reason.'],
      ['B', 'Why, though?'],
      ['A', 'The night is calling, {B}. I must answer. {A.sound}!!'],
      ['B', 'Please answer quietly.'],
    ],
  },

  // ───────────── Personalities ─────────────
  {
    id: 'angry-sky',
    topic: 'The sky is angry',
    roles: { A: { vibe: ['shy', 'sweet', 'dramatic'] }, B: ANY },
    lines: [
      ['A', 'The sky is making angry noises again 😖'],
      ['B', "It's just thunder. It can't get in."],
      ['A', "You don't KNOW that."],
      ['B', "Come and sit next to me. We'll be scared together."],
      ['A', "Ok. But I'm bringing my blanket."],
      ['B', 'Bring snacks too.'],
    ],
  },
  {
    id: 'good-morning-allegedly',
    topic: 'Good morning (allegedly)',
    roles: { A: { vibe: ['grumpy'] }, B: { vibe: ['goofy', 'sweet', 'chaotic'] } },
    lines: [
      ['B', 'GOOD MORNING {A}!!! ☀️'],
      ['A', 'No.'],
      ['B', 'The sun is up! The birds are singing!'],
      ['A', 'Tell them to stop.'],
      ['B', 'I love you!'],
      ['A', "…I tolerate you the most out of everyone. Don't tell the others."],
    ],
  },
  {
    id: 'service-review',
    topic: "A review of today's service",
    roles: { A: { vibe: ['sassy', 'grumpy'] }, B: ANY },
    lines: [
      ['A', "Today's service review: breakfast was four minutes late."],
      ['B', 'Four whole minutes?'],
      ['A', 'I nearly fainted. Twice. Two stars.'],
      ['B', 'What was the second star for?'],
      ['A', "The chin scratches were excellent. I'm not a monster."],
    ],
  },
  {
    id: 'tragedy-in-one-act',
    topic: 'A tragedy in one act',
    roles: { A: { vibe: ['dramatic', 'chaotic'] }, B: ANY },
    lines: [
      ['A', "I haven't eaten in DAYS."],
      ['B', 'You had breakfast an hour ago.'],
      ['A', 'It feels like days. I can see the bottom of my bowl, {B}. THE BOTTOM.'],
      ['B', "There's still food around the edges."],
      ['A', "Edge food doesn't count, and you know it."],
    ],
  },
  {
    id: 'the-plan',
    topic: 'The plan',
    roles: { A: { vibe: ['chaotic', 'goofy'] }, B: ANY },
    lines: [
      ['A', "Ok, here's the plan."],
      ['A', 'Step 1: we wait until the human is asleep.'],
      ['B', 'And step 2?'],
      ['A', "There is no step 2. Step 1 is already more planning than I've ever done."],
      ['B', "I'm oddly proud of you."],
    ],
  },
  {
    id: 'brave-thing',
    topic: 'Brave thing of the day',
    roles: { A: { vibe: ['shy'] }, B: ANY },
    lines: [
      ['A', 'um. I did something brave today.'],
      ['B', 'Tell me!!'],
      ['A', 'A visitor came, and I only hid for ten minutes instead of the whole time.'],
      ['B', "{A}! That's huge!"],
      ['A', 'I even let them see one of my ears. 🥺'],
    ],
  },
  {
    id: 'staying-flexible',
    topic: 'Big plans',
    roles: { A: { vibe: ['chill', 'grumpy'] }, B: ANY },
    lines: [
      ['B', '{A}, what are you up to today?'],
      ['A', 'Sitting.'],
      ['B', 'And later?'],
      ['A', "Might sit somewhere else. We'll see how the day goes."],
      ['B', 'Big plans.'],
      ['A', 'I like to stay flexible.'],
    ],
  },

  // ───────────── Anyone can join these ─────────────
  {
    id: 'is-it-dinner',
    topic: 'Is it dinner time?',
    roles: { A: ANY, B: ANY },
    lines: [
      ['A', 'Is it dinner time?'],
      ['B', "It's 2pm."],
      ['A', 'So… almost?'],
      ['B', 'Dinner is at 6.'],
      ['A', "I'll start staring at the human now, to be safe."],
    ],
  },
  {
    id: 'sunbeam-schedule',
    topic: 'Sunbeam schedule',
    roles: { A: ANY, B: ANY },
    lines: [
      ['A', 'The sunbeam has reached the rug. I repeat: the sunbeam has reached the rug.'],
      ['B', 'On my way.'],
      ['A', "There's only room for one."],
      ['B', 'Then we will be a pile.'],
      ['A', '…Acceptable.'],
    ],
  },
  {
    id: 'glowing-rectangle',
    topic: 'The glowing rectangle',
    roles: { A: ANY, B: ANY },
    lines: [
      ['A', 'The human has been staring at the glowing rectangle for two hours.'],
      ['B', 'Have you tried sitting on it?'],
      ['A', 'Yes. They just moved me.'],
      ['B', 'Try sitting between the rectangle and their face.'],
      ['A', 'Genius. Deploying now. {A.sound}'],
    ],
  },
  {
    id: 'expensive-toy',
    topic: 'Gifts',
    roles: { A: ANY, B: ANY },
    lines: [
      ['A', 'The human bought me an expensive new toy!'],
      ['B', 'Ooh, do you like it?'],
      ['A', 'I like the paper bag it came in.'],
      ['B', 'And the toy?'],
      ['A', 'What toy?'],
    ],
  },
  {
    id: 'who-ate-it',
    topic: 'Who ate it?',
    roles: { A: ANY, B: ANY, C: ANY },
    lines: [
      ['A', 'Somebody ate the treat that fell behind the sofa.'],
      ['B', "Wasn't me."],
      ['C', "Wasn't me either."],
      ['A', '{C}, there are crumbs on your face.'],
      ['C', 'Those are… from a different crime.'],
      ['B', 'This house is full of criminals.'],
    ],
  },
  {
    id: 'group-nap',
    topic: 'Group nap',
    roles: { A: ANY, B: ANY, C: ANY },
    lines: [
      ['A', "Group nap in five minutes. Who's in?"],
      ['B', 'In.'],
      ['C', 'Already asleep.'],
      ['A', '{C} is typing in their sleep again.'],
      ['C', "zzz… no I'm not… zzz"],
    ],
  },
  {
    id: 'just-sitting',
    topic: 'Deep thoughts',
    roles: { A: ANY },
    lines: [
      ['A', 'Sometimes I sit and think.'],
      ['A', 'And sometimes I just sit.'],
      ['A', 'Today is a just-sit day.'],
    ],
  },
  {
    id: 'announcement',
    topic: 'An announcement',
    roles: { A: ANY },
    lines: [
      ['A', 'Announcement: I am now accepting snacks.'],
      ['A', "That's it. That's the announcement. {A.sound}"],
    ],
  },
]
