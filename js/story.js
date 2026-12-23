window.PIPER_STORY = {
  clueGroups: [
    { id: "case", title: "The public case" },
    { id: "window", title: "The window" },
    { id: "paper", title: "Books and paper" },
    { id: "people", title: "People" },
    { id: "proof", title: "The four proofs" }
  ],
  clues: {
    emptyPhoto: { group: "window", title: "Empty at 12:14", text: "Big Dog's photo shows the velvet empty at 12:14 a.m. The collar was gone while the shop was closed." },
    pasteScratch: { group: "proof", title: "Paste scratch", text: "The collar that came home scratched the velvet. Vale's real gems would not. The returned collar is a paste copy." },
    tigerRefuse: { group: "window", title: "Tiger refuses", text: "Tiger slept on that velvet all week. He will not go near the collar that came back. He knows Vale's real ribbon." },
    dueSlip: { group: "window", title: "Due tomorrow", text: "A library slip in the ribbon is stamped tomorrow, the night of the reading. Vale used slips like this as a pull-tab for the collar's tiny door." },
    tornPage: { group: "paper", title: "Torn page", text: "A page is missing from the signed Midnight Collar. The stub is a map of the collar's tiny door, not Vale's lost chapter." },
    checklist: { group: "paper", title: "Scratched time", text: "Mara's closing checklist has 12:05 written, then scratched out. Someone changed the record of the night." },
    baker: { group: "people", title: "Green coat", text: "Nell saw a green coat in the alley at 12:20. Helen wears green. Mara wears green too." },
    replica: { group: "window", title: "Second collar", text: "A second jeweled collar turned up. Tiger will not sniff it. It has the same eager shine as the window copy." },
    photoTruth: { group: "proof", title: "The 12:14 photo", text: "Big Dog photographed the empty velvet and brought Piper the case. The photo breaks Helen's story that the collar never left." },
    realCollar: { group: "proof", title: "Hollow annual", text: "Vale's real collar was hidden in a hollow Christmas annual. A green thread is caught in the lining." },
    letterCorner: { group: "proof", title: "Letter corner", text: "A torn corner of paper sat behind the real collar's tiny door. It matches the letter in Helen's dust jacket." },
    helenLetter: { group: "paper", title: "The letter", text: "The letter names Helen's old sale of a Vale page. One corner is torn away. The jewels were never the prize. This paper was." },
    ribbon: { group: "window", title: "Alley ribbon", text: "A scrap of dark ribbon lay by the drain behind the shop. Someone left through the back after midnight." },
    insideLock: { group: "window", title: "Inside lock", text: "The window lock turns from the inside. The glass is whole. Someone with a shop key opened it." },
    maraMend: { group: "people", title: "The mend", text: "Mara's green coat is mended at the pocket. Helen's coats are never mended. A thread from a mend can catch in a lining." },
    helenNight: { group: "people", title: "Helen's night", text: "Helen stayed after close, took the letter from the collar, and put the collar back. Later she called the paste return a miracle so the reading could go on without police." }
  },
  proofs: ["pasteScratch", "photoTruth", "realCollar", "letterCorner"],
  proofHelp: {
    pasteScratch: "Test the collar on the velvet.",
    photoTruth: "Keep Big Dog's 12:14 photograph.",
    realCollar: "Find the hollow book on the staff shelf.",
    letterCorner: "Open the real collar's tiny door."
  },
  scenes: {}
};

const S = window.PIPER_STORY.scenes;
const ART = "public/art/";

S.splash = {
  type: "comic",
  panels: [
    {
      image: ART + "piper-sage-portrait.jpg",
      caption: "Christmas week. Piper Sage is a private detective. She reads people the way other people read weather.",
      speaker: "PIPER SAGE",
      line: "My name is Piper Sage. I take the cases that do not sit right. I do not skip endings. I read them twice: once for the plot, and once for the lie."
    },
    {
      image: ART + "piper-tiger-home.jpg",
      caption: "She shares the apartment with Tiger, her partner. He cannot talk. He notices everything.",
      speaker: "TIGER",
      line: "I inspect ribbons, motives, and breakfast. Usually in that order. I have already decided the butler did it. I am usually wrong, and never sorry."
    },
    {
      image: ART + "couple-comic.jpg",
      caption: "Big Dog is the man she loves. He brings coffee, and sometimes a locked window.",
      speaker: "BIG DOG",
      line: "You notice what other people walk past. That is why I bring you the hard cases. I trust your eye more than a locked door."
    },
    {
      image: ART + "couple-lantern.jpg",
      caption: "Piper, Big Dog, and Tiger. Christmas week still belongs to the three of them.",
      speaker: "PIPER SAGE",
      line: "If this is a gift, it is a strange one. If it is a case, it already has my name on it."
    },
    {
      image: ART + "splash-door.jpg?v=ch1i",
      caption: "The Lantern Bookshop is their Christmas place. Helen Voss owns it. Mara Ellison closes it at night.",
      speaker: "PIPER SAGE",
      line: "Last year Tiger slept on the window velvet until Helen pretended not to see. I promised him the window seat again."
    },
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "The shop's famous book is The Midnight Collar, a mystery by the local writer I. R. Vale. The last chapter was lost.",
      speaker: "PIPER SAGE",
      line: "Readers have hunted that last chapter for years. Helen says the shop will read it tomorrow night. A lost ending, promised in public. That is how a quiet week turns."
    },
    {
      image: ART + "shop-window-collar.jpg",
      caption: "In the locked front window sits the antique collar that belonged to Vale's cat.",
      speaker: "PIPER SAGE",
      line: "Shop legend says Vale hid the lost chapter with the collar. Tomorrow night the Lantern will unveil it. If the legend is a lie, the whole street will watch."
    },
    {
      image: ART + "julian-portrait.jpg",
      caption: "Julian Peck is a collector. He has been trying to buy the collar all week.",
      speaker: "PIPER SAGE",
      line: "Julian wants the collar before the reading. Helen has refused him. Tomorrow the town will come to hear a lost chapter. Tonight the shop still looks like Christmas."
    }
  ],
  choices: [
    { label: "Morning comes. A note is waiting under the door.", next: "noteBoard" }
  ]
};

S.noteBoard = {
  type: "comic",
  panels: [
    {
      image: ART + "bigdog-street.jpg",
      caption: "Morning. Big Dog is already at the door with coffee, a note, and a case.",
      speaker: "BIG DOG",
      line: "Piper. I walked past the Lantern at 12:14. The velvet was empty. Vale's collar was gone. I photographed it, and I brought the case to you. You see what other people miss."
    },
    {
      image: ART + "shop-window-empty.jpg",
      caption: "A photo is pinned face-down beside the note. By morning, Helen will say the collar never left.",
      speaker: "TIGER",
      line: "He saw the empty window, he kept the proof, and he brought it to you. Turn the picture over. I want to know what midnight looked like."
    }
  ],
  choices: [
    { label: "Turn the photo over.", next: "photoFlip" },
    { label: "Leave it face-down. Go to the shop.", next: "shopArrive" }
  ]
};

S.photoFlip = {
  type: "puzzle",
  puzzle: "photoFlip",
  image: ART + "midnight-polaroid.jpg",
  next: "cutMidnight",
  give: ["emptyPhoto", "photoTruth"]
};

S.cutMidnight = {
  type: "cutscene",
  next: "shopArrive",
  doneLabel: "Go to the shop.",
  panels: [
    {
      image: ART + "cut-midnight-empty.jpg",
      stamp: "12:14 A.M.",
      caption: "Across the street, Big Dog is holding the book he meant to give you.",
      speaker: "BIG DOG",
      line: "The lamp is still on. The velvet should have a collar on it. It doesn't."
    },
    {
      image: ART + "midnight-polaroid.jpg",
      stamp: "12:14 A.M.",
      caption: "He takes the picture. The cushion is empty. No jewels. No ribbon.",
      speaker: "BIG DOG",
      line: "If the collar comes back by morning, someone will call it a miracle. A photograph will still tell the truth."
    },
    {
      image: ART + "bigdog-street.jpg",
      stamp: "MORNING",
      caption: "He keeps the proof safe, and he brings the case to Piper first thing.",
      speaker: "PIPER SAGE",
      line: "Whatever happened in that window happened while the shop was supposed to be closed. Big Dog saw it, kept the picture, and put the case in my hands."
    }
  ]
};

S.shopArrive = {
  type: "comic",
  onEnter: ["tigerRefuse"],
  panels: [
    {
      image: ART + "shop-window-collar.jpg",
      caption: "The Lantern, morning. Vale's collar is back on the velvet, bright as a dare.",
      speaker: "HELEN VOSS",
      line: "Christmas does strange things to old shops. Vale's collar is home. Tomorrow night we read the lost last chapter. I would rather not invite the police into a room full of first editions."
    }
  ],
  choices: [
    { label: "Look at the window with Tiger.", next: "cutTiger" }
  ]
};

S.cutTiger = {
  type: "cutscene",
  next: "shopSearch",
  doneLabel: "Search the window yourself.",
  panels: [
    {
      image: ART + "piper-inspect-collar.jpg?v=ch1i",
      stamp: "MORNING",
      caption: "Tiger stops three feet from the velvet he slept on all week.",
      speaker: "TIGER",
      line: "That is not my seat. I know my seat."
    },
    {
      image: ART + "shop-window-collar.jpg",
      caption: "The collar is back. The reading is tomorrow. Helen wants the night to stay a miracle.",
      speaker: "PIPER SAGE",
      line: "Tiger slept beside Vale's real collar all week. Whatever came home is not that ribbon. Tomorrow the town will watch the reading. If a copy stays in the window, the Lantern will unveil a lie in public."
    }
  ]
};

S.shopSearch = {
  type: "search",
  image: ART + "shop-window-collar.jpg",
  prompt: "Tap the picture. Look closely at the window before you leave. Three things here do not sit right.",
  need: ["collar", "slip", "lock"],
  next: "pastePuzzle",
  hotspots: [
    { id: "tag", label: "The hanging tag", x: 72, y: 66, w: 14, h: 18, note: "The tag says MYSTERY, as if the shop already knows this is a case.", give: [] },
    { id: "collar", label: "The collar on the velvet", x: 36, y: 47, w: 25, h: 21, note: "The gems are too bright. In daylight they look eager to be believed.", give: [] },
    { id: "slip", label: "The paper in the ribbon", x: 53, y: 57, w: 17, h: 28, note: "A library slip is caught in the ribbon: DUE TOMORROW. Tomorrow night is the reading.", give: ["dueSlip"] },
    { id: "lock", label: "The window latch", x: 77.5, y: 41, w: 9, h: 15, note: "The lock turns from the inside. The glass was never broken. Someone with a key opened this window.", give: ["insideLock"] }
  ]
};

S.pastePuzzle = {
  type: "puzzle",
  puzzle: "paste",
  image: ART + "paste-collar.jpg",
  next: "caseQuestions",
  give: ["pasteScratch"]
};

S.caseQuestions = {
  type: "comic",
  panels: [
    {
      image: ART + "paste-collar.jpg",
      caption: "The collar in the window scratched the velvet. Vale's real gems would not.",
      speaker: "PIPER SAGE",
      line: "Vale's collar left at midnight. A paste copy came home. The lock opened from the inside, so someone with a shop key did it. The slip is due tomorrow, the night they promised to read the lost chapter."
    },
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "Keep these four questions. They are the case, on every path.",
      speaker: "TIGER",
      line: "Why did Vale's collar leave. Why did a copy come back. Who had a key. And what was worth more than the jewels: the lost chapter, or something hidden in the collar."
    }
  ],
  choices: [
    { label: "Choose a way into the night.", next: "forkChoice" }
  ]
};

S.forkChoice = {
  type: "comic",
  panels: [
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "Three ways into the same night. Tomorrow's reading is still on the glass.",
      speaker: "PIPER SAGE",
      line: "Tiger wants the alley, where a person could leave after midnight. The signed book may hide what Vale really kept with the collar. Helen, Mara, and Julian each have a reason to want this night quiet. The four questions come with me."
    }
  ],
  choices: [
    { label: "Follow Tiger. Who left through the back door?", next: "pathTiger", setPath: "tiger" },
    { label: "Follow the paper. What did Vale hide?", next: "pathPaper", setPath: "paper" },
    { label: "Follow the people. Who needed the night quiet?", next: "pathPeople", setPath: "people" }
  ]
};

S.pathTiger = {
  type: "comic",
  onEnter: ["ribbon", "baker"],
  panels: [
    {
      image: ART + "alley-night.jpg",
      caption: "Tiger bolts through the back door. Tomorrow the Lantern still means to read Vale's lost chapter.",
      speaker: "TIGER",
      line: "I find a scrap of dark ribbon by the drain. Someone left after midnight, while a shop key could still open that window from the inside."
    },
    {
      image: ART + "bakery-night.jpg",
      caption: "Nell saw a green coat at 12:20. Helen wears green. Mara, who closes the shop, wears green too.",
      speaker: "NELL",
      line: "Green coat. Twenty past midnight. I thought it was Helen taking out the ribbon trash. Helen wears green. So does Mara. If that coat belongs to this theft, tomorrow's lost-chapter reading is already a lie."
    }
  ],
  choices: [
    { label: "Ask Nell if she saw a face.", next: "tigerNell" },
    { label: "Follow Tiger's prints down the alley.", next: "pawPuzzle" }
  ]
};

S.tigerNell = {
  type: "talk",
  portrait: ART + "nell-portrait.jpg",
  speaker: "NELL",
  line: "No face. Hood up. But the coat was mended at the pocket, a neat little stitch. Helen's coats never need mending. She pays people for that. Mara mends her own.",
  choices: [
    { label: "Follow Tiger's prints down the alley.", next: "pawPuzzle" }
  ]
};

S.pawPuzzle = {
  type: "puzzle",
  puzzle: "paws",
  image: ART + "alley-paws.jpg",
  next: "hotelBin"
};

S.hotelBin = {
  type: "comic",
  onEnter: ["replica"],
  panels: [
    {
      image: ART + "hotel-bin.jpg",
      caption: "On the fire escape, Tiger stops at a hotel bin. Julian is staying here, and he wanted Vale's collar before the reading.",
      speaker: "PIPER SAGE",
      line: "Inside is a jeweled collar, tossed like rubbish. For a moment the night feels solved. A found collar would let the shop keep tomorrow's promise."
    },
    {
      image: ART + "hotel-bin.jpg",
      caption: "Tiger will not sniff it. The window copy and this collar share the same eager shine.",
      speaker: "TIGER",
      line: "If this were Vale's ribbon, I would already have my chin on it. A second paste collar does not answer who had a key, or what was worth more than the jewels."
    }
  ],
  choices: [
    { label: "Take the collar anyway. Maybe Tiger is wrong.", next: "falseVictory" },
    { label: "Trust Tiger. This is not the real ribbon.", next: "maraSeen" }
  ]
};

S.pathPaper = {
  type: "comic",
  onEnter: ["tornPage", "checklist"],
  panels: [
    {
      image: ART + "torn-page-book.jpg",
      caption: "The signed Midnight Collar is missing a page. Tomorrow the shop will still promise Vale's lost chapter.",
      speaker: "PIPER SAGE",
      line: "This torn page is not that chapter. The stub is a map of a collar with a tiny door. Someone tore the map out so a reader would not know the collar opens."
    },
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "Mara's closing checklist is neat until 12:05, where the ink has been scratched out.",
      speaker: "PIPER SAGE",
      line: "Mara closes the shop and has a key. Helen already filled an insurance form. Julian demanded the collar before tomorrow's reading. The four questions are still open, including what was worth more than the jewels."
    }
  ],
  choices: [
    { label: "Open the catalog drawer.", next: "catalogPuzzle" },
    { label: "Read the dust jacket of the signed book.", next: "letterRead" }
  ]
};

S.catalogPuzzle = {
  type: "puzzle",
  puzzle: "catalog",
  image: ART + "catalog-drawer.jpg",
  next: "paperSafe",
  give: ["replica", "pasteScratch"]
};

S.paperSafe = {
  type: "comic",
  onEnter: ["replica"],
  panels: [
    {
      image: ART + "paste-collar.jpg",
      caption: "The drawer yields a jeweler's receipt for a paste collar, paid in cash.",
      speaker: "PIPER SAGE",
      line: "Someone ordered a copy of Vale's collar before the reading. Helen's office safe stands open. A jeweled collar sits inside it. Tiger turns his back on both. A copy in a safe is still a copy."
    }
  ],
  choices: [
    { label: "Call this solved. The collar is found.", next: "falseVictory" },
    { label: "Keep reading. The dust jacket is too thick.", next: "letterRead" }
  ]
};

S.pathPeople = {
  type: "comic",
  panels: [
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "Helen owns the Lantern. Julian wants the collar. Mara closes the shop and has a key.",
      speaker: "PIPER SAGE",
      line: "Helen wants tomorrow's lost-chapter reading. Julian wants Vale's collar before that reading. Mara locks the front at night. Big Dog already photographed the empty velvet and brought me the case. The four questions still stand."
    }
  ],
  choices: [
    { label: "Talk to Julian first. Shake the loud one.", next: "peopleJulian" },
    { label: "Talk to Mara first. Quiet people notice locks.", next: "peopleMara" },
    { label: "Talk to Big Dog first. Trust the man who brought the case.", next: "peopleBigDogTrust" },
    { label: "Ask Big Dog what he saw at midnight.", next: "peopleBigDogPress" }
  ]
};

S.peopleJulian = {
  type: "talk",
  portrait: ART + "julian-portrait.jpg",
  speaker: "JULIAN PECK",
  line: "I got it back from a thief. Helen can stop play-acting. Tomorrow's lost-chapter reading will go on, and I will be the man who saved Vale's collar.",
  give: ["replica"],
  image: ART + "paste-collar.jpg",
  choices: [
    { label: "Believe him. Accuse the night.", next: "falseVictory" },
    { label: "Ask Mara why she is mending her coat.", next: "peopleMara" }
  ]
};

S.peopleMara = {
  type: "talk",
  portrait: ART + "mara-portrait.jpg",
  speaker: "MARA ELLISON",
  line: "I close the shop. I lock the front. I have a key, and I notice locks. The mend is nothing, an old catch in the pocket. I did not take a miracle. Helen wants tomorrow's reading left alone.",
  give: ["maraMend"],
  choices: [
    { label: "Show her the photo.", next: "peopleMaraPhoto", need: "emptyPhoto" },
    { label: "Keep the photo back. Talk to Helen.", next: "peopleHelen" }
  ]
};

S.peopleMaraPhoto = {
  type: "talk",
  portrait: ART + "mara-portrait.jpg",
  speaker: "MARA ELLISON",
  line: "Then the window was empty. Helen told me it never left.",
  image: ART + "midnight-polaroid.jpg",
  choices: [
    { label: "Talk to Helen.", next: "peopleHelen" }
  ]
};

S.peopleHelen = {
  type: "talk",
  portrait: ART + "helen-portrait.jpg",
  speaker: "HELEN VOSS",
  line: "The collar never left. Christmas does strange things. Tomorrow we read Vale's lost chapter, and that reading must go on. Please do not open the signed book.",
  choices: [
    { label: "Catch the lie in her story.", next: "contradictPuzzle" }
  ]
};

S.contradictPuzzle = {
  type: "puzzle",
  puzzle: "contradict",
  image: ART + "helen-portrait.jpg",
  next: "maraSeen"
};

S.peopleBigDogTrust = {
  type: "talk",
  portrait: ART + "big-dog-portrait.jpg",
  speaker: "BIG DOG",
  line: "I was across the street with your book. Julian was shouting. Then the velvet was empty. I photographed it and brought it to you, because this is your kind of locked window.",
  give: ["emptyPhoto", "photoTruth"],
  image: ART + "midnight-polaroid.jpg",
  choices: [
    { label: "Go back inside and talk to Mara.", next: "peopleMara" }
  ]
};

S.peopleBigDogPress = {
  type: "talk",
  portrait: ART + "big-dog-portrait.jpg",
  speaker: "BIG DOG",
  line: "I saw the empty cushion, I took the picture, and I came to you. I wanted you on the case before anyone else wrote the story.",
  choices: [
    { label: "Leave him for now. Talk to Julian.", next: "peopleJulian" }
  ]
};

S.falseVictory = {
  type: "comic",
  panels: [
    {
      image: ART + "paste-collar.jpg",
      caption: "The collar in your hands looks finished.",
      speaker: "PIPER SAGE",
      line: "Helen wants tomorrow's lost-chapter reading to go on. Julian wants credit. The town wants a miracle. A found collar is not the same as Vale's ribbon."
    },
    {
      image: ART + "tiger-portrait.jpg",
      caption: "Tiger sits on your notes and refuses to move.",
      speaker: "TIGER",
      line: "If you accuse now, you will be accusing a copy. I will not sniff a fake."
    }
  ],
  choices: [
    { label: "Accuse anyway.", next: "accuse" },
    { label: "Listen to Tiger. Look at the shop again.", next: "maraSeen" }
  ]
};

S.maraSeen = {
  type: "talk",
  portrait: ART + "mara-portrait.jpg",
  speaker: "MARA ELLISON",
  give: ["maraMend"],
  line: "I close at 8:40. I lock the front. I have a key. If you are looking at my coat, it caught on the drawer last winter. Helen does not mend her own clothes. Tomorrow's reading is still on, whatever the window is wearing.",
  choices: [
    { label: "Open the signed book.", next: "letterRead" }
  ]
};

S.letterRead = {
  type: "comic",
  onEnter: ["tornPage", "helenLetter"],
  panels: [
    {
      image: ART + "torn-page-book.jpg",
      caption: "The public story was a lost chapter hidden with Vale's collar. The missing page is a map.",
      speaker: "PIPER SAGE",
      line: "Vale's collar has a tiny door. The due slip in the ribbon was the pull-tab. Someone tore the map out of the signed book so a reader would not know the collar opens."
    },
    {
      image: ART + "dust-jacket-letter.jpg",
      caption: "A letter is folded into the dust jacket. One corner is torn away. It is addressed to Helen.",
      speaker: "PIPER SAGE",
      line: "Helen. The Vale page you sold is named in this receipt. I kept the proof in the collar. After tomorrow's reading, I will not keep quiet."
    },
    {
      image: ART + "dust-jacket-letter.jpg",
      caption: "Now the night has a motive. Tomorrow's reading is why the letter had to vanish.",
      speaker: "TIGER",
      line: "Helen needed that letter gone before the town arrived. Anyone who found it first would have a hold on her. The jewels were never the prize. The lost chapter was the cover."
    }
  ],
  choices: [
    { label: "Look at the collar the way Vale drew it.", next: "cutLetter" }
  ]
};

S.cutLetter = {
  type: "cutscene",
  next: "helenNight",
  doneLabel: "Ask Helen why she stayed after close.",
  panels: [
    {
      image: ART + "cut-collar-door.jpg",
      caption: "The drawing matches the collar. A tiny door. A hiding place. This is what the torn page was mapping.",
      speaker: "PIPER SAGE",
      line: "If the letter lived in the collar, the theft was never about shine. It was about who held Helen's secret before tomorrow's reading."
    }
  ]
};

S.helenNight = {
  type: "talk",
  portrait: ART + "helen-portrait.jpg",
  speaker: "HELEN VOSS",
  give: ["helenNight"],
  line: "I stayed after Mara locked the front. I took the letter from the tiny door and put Vale's collar back. In the morning it was paste, and I called that a miracle. Police would open the signed book and find the sale. The reading is tomorrow. I took the letter. I did not take the collar.",
  choices: [
    { label: "See the hour she stayed.", next: "cutHelen" }
  ]
};

S.cutHelen = {
  type: "cutscene",
  next: "cutNight",
  doneLabel: "Stay with the night.",
  panels: [
    {
      image: ART + "cut-helen-letter.jpg",
      stamp: "9:15 P.M.",
      caption: "After Mara locks the front, Helen stays. She has the tiny key from the dust jacket. The lost-chapter reading is tomorrow.",
      speaker: "HELEN VOSS",
      line: "If I take the letter, the past stays in this shop. The collar can go back on the velvet. No one has to know."
    },
    {
      image: ART + "shop-window-collar.jpg",
      stamp: "9:20 P.M.",
      caption: "She puts Vale's collar back. The tiny door is empty. She believes the night is buried.",
      speaker: "PIPER SAGE",
      line: "Helen took a letter. She did not take the collar. At 9:20 the velvet still had Vale's real ribbon on it."
    }
  ]
};

S.cutNight = {
  type: "cutscene",
  next: "nightPayoff",
  doneLabel: "Put the window and the letter together.",
  panels: [
    {
      image: ART + "cut-julian-glass.jpg",
      stamp: "10:50 P.M.",
      caption: "Julian Peck bangs on the glass. He wants Vale's collar before tomorrow's reading. Helen refuses. Big Dog sees the argument from across the street.",
      speaker: "JULIAN PECK",
      line: "That collar belongs in a collection, not a Christmas window."
    },
    {
      image: ART + "cut-midnight-empty.jpg",
      stamp: "12:14 A.M.",
      caption: "Helen has already gone home, believing Vale's collar was still on the velvet. The window is empty.",
      speaker: "PIPER SAGE",
      line: "Helen took the letter at 9:15 and put the collar back. At 12:14 Big Dog photographs empty velvet. Someone with a shop key came after she left."
    },
    {
      image: ART + "shop-window-collar.jpg",
      stamp: "MORNING",
      caption: "By morning a collar is on the velvet again. Tiger will not go near it. Tomorrow's reading is still on the glass.",
      speaker: "TIGER",
      line: "Returned is not the same as restored. Ask who needed the letter, not who wanted the shine."
    }
  ]
};

S.nightPayoff = {
  type: "comic",
  panels: [
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "Two crimes sit under one Christmas window.",
      speaker: "PIPER SAGE",
      line: "Helen took the letter and put Vale's collar back. After she went home, someone with a shop key opened the window. At 12:14 the velvet was empty. By morning a paste copy was home. The real collar is still missing."
    },
    {
      image: ART + "paste-collar.jpg",
      caption: "The public promise is still tomorrow's lost-chapter reading. The private prize was the letter.",
      speaker: "TIGER",
      line: "Keep the four questions. Who had a key. Why a copy came back. What was worth more than the jewels. And who emptied the window after Helen went home."
    }
  ],
  choices: [
    { label: "Find Big Dog. Confirm the 12:14 hour.", next: "bigDogMeet" }
  ]
};

S.bigDogMeet = {
  type: "comic",
  onEnter: ["emptyPhoto", "photoTruth"],
  panels: [
    {
      image: ART + "big-dog-portrait.jpg",
      caption: "Big Dog turns the photo over. 12:14. Empty velvet. This is the hour Helen cannot explain.",
      speaker: "BIG DOG",
      line: "Helen says the collar never left. This picture says it did. I kept it for you. Put the night in order, then find Vale's real ribbon before tomorrow's reading."
    }
  ],
  choices: [
    { label: "Put the night in order.", next: "timelinePuzzle" }
  ]
};

S.timelinePuzzle = {
  type: "puzzle",
  puzzle: "timeline",
  image: ART + "midnight-polaroid.jpg",
  next: "shelfPuzzle"
};

S.shelfPuzzle = {
  type: "puzzle",
  puzzle: "shelf",
  image: ART + "staff-shelf.jpg",
  next: "cutHollow"
};

S.cutHollow = {
  type: "cutscene",
  next: "findReal",
  doneLabel: "Look inside.",
  panels: [
    {
      image: ART + "staff-shelf.jpg",
      caption: "One Christmas annual does not sit flush with the others.",
      speaker: "TIGER",
      line: "Books that hide things stand proud. I have been staring at this one."
    },
    {
      image: ART + "cut-hollow-book.jpg",
      caption: "The annual is hollow. Tiger leans in. This time he does not turn away.",
      speaker: "PIPER SAGE",
      line: "If this is Vale's real ribbon, the window has been wearing a paste costume. Someone hid the truth on the staff shelf, where a shop key could reach."
    }
  ]
};

S.findReal = {
  type: "comic",
  onEnter: ["realCollar", "letterCorner"],
  panels: [
    {
      image: ART + "real-collar-annual.jpg",
      caption: "The Christmas annual is hollow.",
      speaker: "PIPER SAGE",
      line: "Inside is Vale's real collar, duller and older than the paste copy in the window. A green thread is caught in the lining. A torn corner of paper sits behind the tiny door."
    },
    {
      image: ART + "dust-jacket-letter.jpg",
      caption: "The corner matches Helen's letter. The thread matches a mended coat, not a hem that was never torn.",
      speaker: "PIPER SAGE",
      line: "Someone wanted what was in that door. The letter was already gone. They hid the real collar and left a copy in the window, so tomorrow's reading could still pretend the legend was true. Tiger is looking at Vale's real ribbon, and this time he does not turn away."
    }
  ],
  choices: [
    { label: "Lay the case out before the accusation.", next: "accusePrep" },
    { label: "Return to the corkboard.", next: "board" }
  ]
};

S.accusePrep = {
  type: "comic",
  panels: [
    {
      image: ART + "real-collar-annual.jpg",
      caption: "The four proofs are in. Now pin three answers.",
      speaker: "PIPER SAGE",
      line: "Helen took the letter and went home. Someone else emptied the window. Open the case file if a card is unclear. Then name who did it, what they wanted, and what proves the collar left."
    }
  ],
  choices: [
    { label: "Pin the three answers.", next: "accuse" },
    { label: "Open the case file.", next: "clues" }
  ]
};

S.accuse = { type: "accuse" };

S.wrong = {
  type: "comic",
  panels: [
    {
      image: ART + "tiger-portrait.jpg",
      caption: "Tiger knocks a pin loose.",
      speaker: "TIGER",
      line: "That pin does not fit the night. Helen took the letter and went home. Ask again who emptied the window after that, what they wanted, and what proves the collar left."
    }
  ],
  choices: [
    { label: "Keep looking.", next: "resume" },
    { label: "Back to the corkboard.", next: "board" }
  ]
};

S.solved = {
  type: "comic",
  panels: [
    {
      image: ART + "solved-together.jpg",
      caption: "SOLVED",
      speaker: "PIPER SAGE",
      line: "Mara emptied the window after Helen went home. She wanted the letter, then panicked when Helen had already taken it. She hid Vale's real collar in the hollow annual and left a paste copy for tomorrow's reading."
    },
    {
      image: ART + "solved-together.jpg",
      caption: "Tiger finally puts his chin on the real ribbon.",
      speaker: "BIG DOG",
      line: "Merry Christmas, Piper. Next case is on the board whenever you want it."
    },
    {
      image: ART + "couple-comic.jpg",
      caption: "The comic can end. Piper, Tiger, and Big Dog do not have to.",
      speaker: "PIPER SAGE",
      line: "Thank you for seeing the empty window, keeping the proof, and bringing me the locked case."
    }
  ],
  choices: [
    { label: "Replay another path.", next: "replay" },
    { label: "Return to the corkboard.", next: "board" }
  ]
};
