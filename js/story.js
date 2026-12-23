window.PIPER_STORY = {
  clues: {
    emptyPhoto: { title: "Midnight photo", text: "Big Dog's photo, 12:14 a.m. The velvet is empty." },
    pasteScratch: { title: "Paste scratch", text: "The returned collar left a scratch in the velvet." },
    tigerRefuse: { title: "Tiger refuses", text: "Tiger will not go near the collar in the window." },
    dueSlip: { title: "Due tomorrow", text: "A library slip is caught in the ribbon, stamped tomorrow, the night of the reading." },
    tornPage: { title: "Torn page", text: "A page is missing from the signed Midnight Collar. The stub shows a collar with a tiny door." },
    checklist: { title: "Scratched time", text: "Mara's closing checklist has 12:05 written, then scratched out." },
    baker: { title: "Green coat", text: "Nell the baker saw a green coat at 12:20." },
    replica: { title: "Second collar", text: "A second jeweled collar turned up. Tiger will not sniff it." },
    photoTruth: { title: "Why he waited", text: "Big Dog waited until morning. He said he was afraid of the photograph." },
    realCollar: { title: "Hollow annual", text: "A duller collar sat inside a hollow Christmas annual. A green thread is caught in the lining." },
    letterCorner: { title: "Letter corner", text: "A torn corner of paper was sitting in the collar's tiny door." },
    helenLetter: { title: "The letter", text: "A letter in the dust jacket names an old sale of a Vale page. One corner is torn away." },
    ribbon: { title: "Alley ribbon", text: "A scrap of dark ribbon lay by the drain behind the shop." },
    insideLock: { title: "Inside lock", text: "The window lock turns from the inside. The glass is whole." },
    maraMend: { title: "The mend", text: "Mara's green coat is mended at the pocket." },
    helenNight: { title: "Helen's night", text: "Helen stayed after close. She took a letter from the collar and later called the return a miracle." }
  },
  proofs: ["pasteScratch", "photoTruth", "realCollar", "letterCorner"],
  scenes: {}
};

const S = window.PIPER_STORY.scenes;
const ART = "public/art/";

S.splash = {
  type: "comic",
  panels: [
    {
      image: ART + "piper-tiger-home.jpg",
      caption: "Christmas week. The apartment is quiet enough to hear a page turn.",
      speaker: "PIPER SAGE",
      line: "I do not skip endings. I read them twice: once for the plot, and once for the lie."
    },
    {
      image: ART + "tiger-portrait.jpg",
      caption: "Tiger, partner, critic, and self-appointed inspector of ribbons.",
      speaker: "TIGER",
      line: "I have already decided the butler did it. I am usually wrong, and never sorry."
    },
    {
      image: ART + "couple-comic.jpg",
      caption: "Big Dog arrives with two coffees and a theory.",
      speaker: "BIG DOG",
      line: "You notice what other people walk past. That is why I bring you the locked windows."
    },
    {
      image: ART + "couple-lantern.jpg",
      caption: "The case can wait one more breath. Christmas week still belongs to the three of them.",
      speaker: "PIPER SAGE",
      line: "If this is a gift, it is a strange one. If it is a case, it already has my name on it."
    },
    {
      image: ART + "splash-door.jpg",
      caption: "The Lantern Bookshop is their Christmas place. Helen Voss keeps it. Mara Ellison closes it.",
      speaker: "PIPER SAGE",
      line: "Last year Tiger slept on the window velvet until Helen pretended not to see. I promised him the window seat again."
    },
    {
      image: ART + "shop-window-collar.jpg",
      caption: "In the locked front window sits the antique collar that belonged to Vale's cat.",
      speaker: "PIPER SAGE",
      line: "Tomorrow night the shop will read the lost last chapter of The Midnight Collar. Shop legend says Vale hid that chapter with the collar. Julian Peck has been trying to buy it all week."
    }
  ],
  choices: [
    { label: "A note is waiting under the door.", next: "noteBoard" }
  ]
};

S.noteBoard = {
  type: "comic",
  panels: [
    {
      image: ART + "bigdog-street.jpg",
      caption: "Morning. The coffee is cold. The note is not.",
      speaker: "BIG DOG",
      line: "Piper. The velvet was empty at 12:14. Vale's collar was gone. I should have called you then. I didn't. Please take it."
    },
    {
      image: ART + "shop-window-empty.jpg",
      caption: "A photo is pinned face-down beside the note.",
      speaker: "TIGER",
      line: "I put one paw on the pin. He saw something, and he waited."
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
  next: "shopArrive",
  give: ["emptyPhoto"]
};

S.shopArrive = {
  type: "comic",
  onEnter: ["tigerRefuse"],
  panels: [
    {
      image: ART + "shop-window-collar.jpg",
      caption: "The Lantern, morning. Vale's collar is back on the velvet, bright as a dare.",
      speaker: "HELEN VOSS",
      line: "Christmas does strange things to old shops. The collar is home. The reading is tomorrow night. I would rather not invite the police into a room full of first editions."
    },
    {
      image: ART + "piper-inspect-collar.jpg",
      caption: "Tiger stops three feet from the window and will not take another step.",
      speaker: "PIPER SAGE",
      line: "He loved that velvet all week. Whatever came home, it is not the collar he slept beside. If this paste stays in the window, the shop will unveil a lie in public."
    }
  ],
  choices: [
    { label: "Search the window yourself.", next: "shopSearch" }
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
      line: "So the collar came back, and it is not the collar that left. The lock opened from the inside. The slip in the ribbon is due tomorrow, the night of the reading."
    },
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "Four questions sit on the counter with the cold coffee.",
      speaker: "TIGER",
      line: "Why did it leave. Why did it come back wrong. Who had a key. And what was worth more than the jewels."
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
      caption: "Three ways into the same night.",
      speaker: "PIPER SAGE",
      line: "Tiger wants the alley. The signed book wants to be read. The people want to be believed. I will follow one of those first."
    }
  ],
  choices: [
    { label: "Follow Tiger. He is staring at the back door.", next: "pathTiger", setPath: "tiger" },
    { label: "Follow the paper. The signed book is on the counter.", next: "pathPaper", setPath: "paper" },
    { label: "Follow the people. Someone is lying in a quiet voice.", next: "pathPeople", setPath: "people" }
  ]
};

S.pathTiger = {
  type: "comic",
  onEnter: ["ribbon", "baker"],
  panels: [
    {
      image: ART + "alley-night.jpg",
      caption: "Tiger bolts through the back door as if the shop has insulted him.",
      speaker: "TIGER",
      line: "I find a scrap of dark ribbon by the drain. The bakery at the far end is still warm."
    },
    {
      image: ART + "bakery-night.jpg",
      caption: "Nell, flour on her wrists, does not look surprised to see a detective and a cat.",
      speaker: "NELL",
      line: "Green coat. Twenty past midnight. I thought it was Helen taking out the ribbon trash."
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
  line: "No face. Hood up. But the coat was mended at the pocket, a neat little stitch. Helen's coats never need mending. She pays people for that.",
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
      caption: "On the fire escape, Tiger stops at a hotel bin and hisses.",
      speaker: "PIPER SAGE",
      line: "Inside is a jeweled collar, tossed like rubbish. Julian is staying in this hotel. For a moment the night feels solved."
    },
    {
      image: ART + "hotel-bin.jpg",
      caption: "Tiger will not sniff it.",
      speaker: "TIGER",
      line: "If this were the ribbon, I would already have my chin on it. This shine is the same eager shine as the window."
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
      caption: "The signed Midnight Collar is missing a page.",
      speaker: "PIPER SAGE",
      line: "The stub shows a pencil sketch of a collar with a tiny door. Someone tore this page out on purpose. It looks like a map, not a chapter."
    },
    {
      image: ART + "shop-interior-morning.jpg",
      caption: "Mara's closing checklist is neat until 12:05, where the ink has been scratched out.",
      speaker: "PIPER SAGE",
      line: "Helen's insurance form is already filled, as if she expected trouble. Julian's letter demands the collar before the reading."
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
      line: "Someone ordered a copy of Vale's collar. Helen's office safe stands open. A jeweled collar sits inside it. Tiger turns his back on both."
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
      caption: "Helen is calm. Julian is loud. Mara is quiet.",
      speaker: "PIPER SAGE",
      line: "Big Dog is waiting across the street, hands in his coat. Interview order will change what they risk saying."
    }
  ],
  choices: [
    { label: "Talk to Julian first. Shake the loud one.", next: "peopleJulian" },
    { label: "Talk to Mara first. Quiet people notice locks.", next: "peopleMara" },
    { label: "Talk to Big Dog first. Trust the client.", next: "peopleBigDogTrust" },
    { label: "Pressure Big Dog. He was there at midnight.", next: "peopleBigDogPress" }
  ]
};

S.peopleJulian = {
  type: "talk",
  portrait: ART + "julian-portrait.jpg",
  speaker: "JULIAN PECK",
  line: "I got it back from a thief. Helen can stop play-acting. The reading will go on, and I will be the man who saved Vale's collar.",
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
  line: "I close the shop. I notice locks. The mend is nothing, an old catch in the pocket. I did not take a miracle.",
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
  line: "The collar never left. Christmas does strange things. Please do not open the signed book.",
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
  line: "I waited because I thought the picture would hang me. I was across the street with your book. Julian was shouting. Then the velvet was empty.",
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
  line: "Because I love you enough to be stupid. I thought if I stayed quiet, the shop would sort it. I was wrong.",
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
      line: "Helen wants the reading to go on. Julian wants credit. The town wants a miracle. The reading is tomorrow night."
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
  line: "I close at 8:40. I lock the front. If you are looking at my coat, it caught on the drawer last winter. Helen does not mend her own clothes.",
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
      caption: "The signed Midnight Collar is missing a page. The stub shows a collar with a tiny door.",
      speaker: "PIPER SAGE",
      line: "This is not the lost chapter. It is a map of the collar. Vale hid something behind that little door."
    },
    {
      image: ART + "dust-jacket-letter.jpg",
      caption: "The dust jacket crackles. A letter is folded into the flap, one corner torn away.",
      speaker: "PIPER SAGE",
      line: "Helen. The Vale page you sold is named in this receipt. I kept the proof in the collar. After tomorrow's reading, I will not keep quiet."
    },
    {
      image: ART + "dust-jacket-letter.jpg",
      caption: "The jewels were never the prize.",
      speaker: "TIGER",
      line: "Someone wanted this paper more than the shine. Helen asked you not to open the book."
    }
  ],
  choices: [
    { label: "Ask Helen why she stayed after close.", next: "helenNight" }
  ]
};

S.helenNight = {
  type: "talk",
  portrait: ART + "helen-portrait.jpg",
  speaker: "HELEN VOSS",
  give: ["helenNight"],
  line: "I stayed after Mara locked the front. I opened the collar, took the letter, and put the collar back. In the morning it was paste, and I called that a miracle. If the police come, they will open the signed book. The reading is tomorrow. I needed the night to stay quiet.",
  choices: [
    { label: "Put the window, the slip, and the second collar together.", next: "nightPayoff" }
  ]
};

S.nightPayoff = {
  type: "comic",
  panels: [
    {
      image: ART + "shop-window-collar.jpg",
      caption: "The lock turned from the inside. The glass never broke. Someone with a shop key opened the window.",
      speaker: "PIPER SAGE",
      line: "The due slip in the ribbon is Vale's old marker. Tomorrow is the reading. That is why the night had a clock on it."
    },
    {
      image: ART + "paste-collar.jpg",
      caption: "The collar that came home is paste. The second collar, in the hotel bin or the safe or Julian's hand, is paste too.",
      speaker: "TIGER",
      line: "Two fakes. One real ribbon. The real one is not in the window, and it is not in Julian's story."
    },
    {
      image: ART + "midnight-polaroid.jpg",
      caption: "At 12:14 the velvet was empty. Helen says the collar never left. Those two things cannot both be true.",
      speaker: "PIPER SAGE",
      line: "Helen took the letter at 9:15 and put the collar back. Later the window was empty, then a paste collar came home. Big Dog still has the hour he was afraid of."
    }
  ],
  choices: [
    { label: "Find Big Dog. He still has a secret.", next: "bigDogMeet" }
  ]
};

S.bigDogMeet = {
  type: "comic",
  onEnter: ["emptyPhoto", "photoTruth"],
  panels: [
    {
      image: ART + "big-dog-portrait.jpg",
      caption: "Big Dog turns the photo over. 12:14. Empty velvet.",
      speaker: "BIG DOG",
      line: "I waited because I was afraid. You can be angry. Just don't let them hang the wrong person, including me."
    },
    {
      image: ART + "couple-comic.jpg",
      caption: "Tiger bumps his shin, which is as close as Tiger comes to forgiveness.",
      speaker: "PIPER SAGE",
      line: "Cowardice is not the same crime as theft. The photo still tells the truth he was afraid of. Helen's miracle has a hole in it."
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
  next: "findReal"
};

S.findReal = {
  type: "comic",
  onEnter: ["realCollar", "letterCorner"],
  panels: [
    {
      image: ART + "real-collar-annual.jpg",
      caption: "The Christmas annual is hollow.",
      speaker: "PIPER SAGE",
      line: "Inside is a collar, duller and older than the one in the window. A green thread is caught in the lining. A torn corner of paper sits behind the tiny door."
    },
    {
      image: ART + "dust-jacket-letter.jpg",
      caption: "The corner, the letter, the thread.",
      speaker: "PIPER SAGE",
      line: "The torn corner matches the letter in Helen's jacket. The green thread matches the mend in Mara's coat. Tiger is looking at the real ribbon, and this time he does not turn away."
    }
  ],
  choices: [
    { label: "Pin the accusation.", next: "accuse" },
    { label: "Return to the corkboard.", next: "board" }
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
      line: "That pin is early, or aimed at the wrong crime. Look at the board again. I will wait."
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
      line: "Mara emptied the window. She wanted the letter, then panicked when Helen had already taken it. The paste collar was a stall. The real collar waited in a hollow book."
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
      line: "Thank you for bringing me the locked window. Next time, call me at 12:14."
    }
  ],
  choices: [
    { label: "Replay another path.", next: "replay" },
    { label: "Return to the corkboard.", next: "board" }
  ]
};
