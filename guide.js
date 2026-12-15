const guide = {
  "supportPatterns": [
    "\\bi want to die\\b",
    "\\bi wanna die\\b",
    "\\bi want to kill myself\\b",
    "\\bi wanna kill myself\\b",
    "\\bend my life\\b",
    "\\bno reason to live\\b",
    "\\bi can't go on\\b",
    "\\bi can not go on\\b",
    "\\bhurt myself\\b",
    "\\bself[- ]harm\\b",
    "\\bcut myself\\b",
    "\\bbleed out\\b",
    "\\bdisappear forever\\b"
  ],
  "supportNotice": "It sounds like you're going through something really hard. I’m not a medical professional, but you deserve real support right now.\n\nIf you’re in immediate danger or might hurt yourself, call your local emergency number right now.\nIf you're in the U.S., you can call or text 988 (Suicide & Crisis Lifeline).\nIf you're outside the U.S., please consider reaching out to local emergency services or a qualified mental health professional in your area.\n\nFor now, here’s a gentle, comforting scene to help you breathe and ground.",
  "categories": {
    "joy": "sky",
    "surprise": "fair",
    "love": "lanterns",
    "tired": "beach",
    "sadness": "rain",
    "nervousness": "forest",
    "embarrassment": "lanterns",
    "fear": "forest",
    "anger": "harbor",
    "neutral": "sky",
    "disgust": "harbor",
    "excited": "fair"
  },
  "worlds": {
    "sky": [
      "Cloud Atlas",
      "A blue-and-ivory balloon hangs above the clouds in the pale morning light."
    ],
    "lanterns": [
      "Lantern Lake",
      "Paper lanterns rise above a castle reflected in still water."
    ],
    "harbor": [
      "Daybreak Harbour",
      "A sailboat slips across the harbour in the first light of day."
    ],
    "forest": [
      "The Fernwood",
      "Fireflies glow among the ferns where sunlight reaches the forest floor."
    ],
    "fair": [
      "Starlight Fair",
      "A Ferris wheel turns above a summer festival as the evening lights come on."
    ],
    "rain": [
      "Rainwood",
      "A light rain falls through a quiet grove and touches the pool below."
    ],
    "beach": [
      "First Light Beach",
      "Face the open sea at sunrise as shallow waves wash over the sand."
    ]
  },
  "refinements": [
    [
      "embarrassment",
      "embarrass(?:ed|ing|ment)|ashamed|humiliated|felt awkward"
    ],
    [
      "tired",
      "exhausted|sleepy|worn out|drained|tired(?! of)"
    ],
    [
      "nervousness",
      "nervous|anxious|on edge|worried|stressed(?: out)?"
    ],
    [
      "love",
      "in love|my crush|adore (?:him|her|them)|love (?:him|her|them|my partner)|loved ones"
    ],
    [
      "excited",
      "excited|thrilled|celebrating|celebrate|overjoyed"
    ]
  ],
  "previewRules": [
    [
      "sadness",
      "sad|lonely|heartbroken|miss (?:her|him|them)|upset"
    ],
    [
      "fear",
      "afraid|frightened|terrified|scared"
    ],
    [
      "anger",
      "angry|furious|frustrated|mad at"
    ],
    [
      "surprise",
      "surprised|amazed|astonished"
    ],
    [
      "disgust",
      "disgusted|grossed out|revolted"
    ],
    [
      "joy",
      "happy|delighted|proud|content|smiling"
    ]
  ]
};
