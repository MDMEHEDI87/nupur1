export type SceneId =
  | 'intro'
  | 'connection'
  | 'rose'
  | 'proposal'
  | 'yes'
  | 'thinking';

export const SCENE_ORDER: SceneId[] = [
  'intro',
  'connection',
  'rose',
  'proposal',
];

export const PROPOSAL_CONTENT = {
  recipient: 'Nupur Akter',
  sender: 'Mehedi Hasan',
  projectTitle: 'A Rose for Nupur 🌹',

  intro: {
    chapterLabel: '01 · The First Rose',
    eyebrow: 'A little something for you...',
    title: 'Nupur Akter 🌹',
    subtitle: 'Some unexpected connections deserve a beautiful beginning.',
    cta: 'ENTER THE GARDEN',
  },

  connection: {
    chapterLabel: '02 · Our Little Connection',
    eyebrow: 'Midnight Garden Path',
    lines: [
      'Funny how life works sometimes...',
      'Somewhere on Facebook, two people who barely knew each other started talking.',
      'And somehow, those conversations became a little part of the day.',
      "I've enjoyed getting to know you, Nupur.",
      "And even though I've only seen you in pictures twice...",
      "There's still so much I'd love to discover about you.",
      "Maybe that's what makes this little connection interesting.",
    ],
    cta: "THERE'S SOMETHING ELSE 🌹",
  },

  rose: {
    chapterLabel: '03 · A Rose for You',
    eyebrow: 'Crimson Bloom',
    heading: 'Okay, Nupur... can I tell you something? ❤️',
    lines: [
      "I've genuinely enjoyed our conversations.",
      "There's something charming about getting to know someone little by little.",
      "And honestly, you've made me curious about what a closer connection with you could feel like.",
      'So I thought...',
      'Why not let a little honesty bloom?',
    ],
    cta: "SHOW ME WHAT YOU'VE GOT 🌹",
  },

  proposal: {
    chapterLabel: '04 · The Big Question',
    eyebrow: 'The Rose Sanctuary',
    preHeading: 'Nupur Akter...',
    heading: 'Will You Be My Girlfriend? ❤️',
    paragraphs: [
      "I know we're still discovering each other, and there's a lot we haven't experienced together yet.",
      "But I'd really like the chance to know you more deeply, make you smile, share little moments, and see where this beautiful connection might take us.",
    ],
    closingLead: 'So, Nupur...',
    closingQuestion: 'Would you like to give us a chance?',
    yesButton: "YES, LET'S GIVE IT A CHANCE ❤️",
    thinkingButton: 'I NEED SOME TIME 🤍',
  },

  yes: {
    chapterLabel: 'A Sweet Beginning',
    eyebrow: 'In Full Bloom',
    heading: 'WAIT... YOU SAID YES?! ❤️',
    paragraphs: [
      'Nupur, you just made this little story a whole lot sweeter.',
      "Here's to more conversations, unexpected smiles, playful moments, and beautiful memories waiting to bloom.",
      "Let's see where this little adventure takes us.",
    ],
    signOffLead: 'With affection,',
    signature: 'Mehedi Hasan',
    cta: 'EXPERIENCE IT AGAIN',
  },

  thinking: {
    chapterLabel: 'Under Gentle Moonlight',
    eyebrow: 'Always Respect',
    heading: "That's Completely Okay, Nupur. 🤍",
    paragraphs: [
      "I don't want you to feel rushed.",
      'Take your time and be honest about how you feel.',
      'Your comfort and happiness matter.',
      "I'd still be glad to keep getting to know you, if that's something you'd like too.",
    ],
    signature: '— Mehedi Hasan',
    cta: 'START AGAIN',
  },
} as const;
