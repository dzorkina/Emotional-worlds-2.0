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
    "sadness": "forest",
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
      "For a moment, the blue-and-ivory balloon seems to hang perfectly still. Then a break opens in the morning clouds, and far below, a little island comes into view. From up here the sea looks almost silver, except where the island casts a long blue shadow across the water. The breeze carries the balloon on, and the clouds slowly close over that glimpse of the world below.",
      "A blue-and-ivory balloon hangs above the clouds in the pale morning light."
    ],
    "lanterns": [
      "Lantern Lake",
      "The castle windows glow along the shore, each with a light of its own on the lake below. Then one golden light begins to rise. A paper lantern clears the castle roof while its reflection trembles on the water, breaking into little pieces whenever a ripple passes. Soon there are lanterns all across the sky, but that first one is still just bright enough to follow.",
      "Paper lanterns rise above a castle reflected in still water."
    ],
    "harbor": [
      "Daybreak Harbour",
      "The harbour is still in shadow when the first sail catches the sun. For a moment it shines like a small flame against the blue hills. A loose rope taps softly against the mast until the breeze picks up and the sail fills. As the boat slips past the lighthouse, its wake reaches the other boats at the quay, and one by one they begin to rock.",
      "A sailboat slips across the harbour in the first light of day."
    ],
    "forest": [
      "The Fernwood",
      "Deep in the ferns, a little green light appears and goes out again. For a few seconds there is only the soft rustle of the leaves. Then another firefly answers from the roots of an old tree, and another glows beside a stone thick with moss. Beyond them, sunlight comes through a gap in the branches and turns a single fern the colour of honey.",
      "Fireflies glow among the ferns where sunlight reaches the forest floor."
    ],
    "fair": [
      "Starlight Fair",
      "Follow the smell of warm caramel apples to the foot of the Ferris wheel. At the next stall, a girl winds pink cotton candy around a paper cone, turning it slowly until the last thread of sugar comes free. As the wheel lifts you above the stalls, the music and laughter grow softer. At the very top, the evening breeze carries just a trace of caramel all the way up from the square.",
      "A Ferris wheel turns above a summer festival as the evening lights come on."
    ],
    "rain": [
      "Rainwood",
      "Rain has been falling long enough for the whole grove to smell of wet grass and dark earth. Under the trees, each leaf seems to keep its own time. One holds a silver drop long after the others have let theirs fall. When it finally slips into the pool, a circle spreads across the water, widening until it meets another halfway to the bank.",
      "A light rain falls through a quiet grove and touches the pool below."
    ],
    "beach": [
      "First Light Beach",
      "Before sunrise, the sea and sky are so close in colour that the horizon is hard to find. Then a thin line of gold appears, and the edge of each wave catches a little of its light. The tide slides up the beach with a soft hiss and leaves the sand shining like glass. For a moment, the morning sky stretches all the way across the shore.",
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
  ],
  "worldRules": [
    {
      "world": "rain",
      "all": [
        "over[- ]?stimulated|sensory overload"
      ]
    },
    {
      "world": "rain",
      "all": [
        "too (?:loud|noisy)|too much (?:noise|stimulation|sensory input)|too many (?:sounds|stimuli)",
        "(?:want|need|wish for|could use|looking for) (?:somewhere quiet|someplace quiet|a quiet (?:place|moment|break)|(?:some |a little |a bit of )?(?:quiet|silence|peace)|a (?:break|breather)|to (?:decompress|unwind))"
      ]
    },
    {
      "world": "forest",
      "all": [
        "my (?:cat|dog|pet) (?:died|passed away)"
      ]
    }
  ]
};
