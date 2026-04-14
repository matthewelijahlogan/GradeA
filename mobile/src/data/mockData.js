export const rules = {
  notificationThreshold: 5,
  baseOutgoingSlots: 3,
  meetupRewardSlots: 2,
  visibleBoardCap: 5,
  maxTwoWayExchanges: 30
};

export const men = [
  {
    id: "marcus",
    name: "Marcus Cole",
    age: 31,
    city: "Atlanta",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80"
    ],
    headline: "Restaurant owner, weekend traveler, sharp dresser.",
    bio: "High-initiative, direct, and socially in demand. Signals best with women who actually convert chemistry into plans.",
    desirabilityScore: 9.2,
    publicTier: "Grade A",
    gradeAVotes: 54,
    gradeAThreshold: 50,
    realisticPrompt: "Only use Grade A if this man is truly top-tier in looks, behavior, intent, and follow-through.",
    credibilityScore: 91,
    verifiedMeetups: 12,
    focus: "Shortlists fast",
    tags: ["high attention", "nightlife", "long-term open"]
  },
  {
    id: "julian",
    name: "Julian Price",
    age: 29,
    city: "Dallas",
    photo:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=80"
    ],
    headline: "Fitness coach with calm energy and strong follow-through.",
    bio: "Lower noise, higher consistency. Great example of the man who gets stronger in the system because he actually shows up.",
    desirabilityScore: 8.4,
    publicTier: "10",
    gradeAVotes: 16,
    gradeAThreshold: 50,
    realisticPrompt: "Be strict. A 10 means exceptional. Grade A is reserved for the rarest men only.",
    credibilityScore: 94,
    verifiedMeetups: 16,
    focus: "Very consistent",
    tags: ["reliable", "gym", "date-ready"]
  },
  {
    id: "elias",
    name: "Elias Ward",
    age: 34,
    city: "Miami",
    photo:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
    ],
    headline: "Creative director, high social proof, selective with time.",
    bio: "Gets a lot of signals. Women who unlock his board can see when he is still open versus nearly locked in.",
    desirabilityScore: 9.5,
    publicTier: "10",
    gradeAVotes: 39,
    gradeAThreshold: 50,
    realisticPrompt: "Rate like the result matters. Do not inflate. Grade A takes repeated independent agreement from women.",
    credibilityScore: 87,
    verifiedMeetups: 9,
    focus: "High competition",
    tags: ["high status", "creative", "selective"]
  }
];

export const productPillars = [
  {
    title: "Women-Led Scoring",
    body: "Women review men deeply and score them from 1 to 10, with Grade A reserved for rare top-tier men."
  },
  {
    title: "Scarcity Over Spam",
    body: "Men start with limited live outreach until they complete verified dates and maintain credibility."
  },
  {
    title: "Contender Boards",
    body: "A 5+ rating unlocks an anonymized competitive board showing whether a man is open, narrowing, or shortlisting."
  },
  {
    title: "Consensus Grade A",
    body: "A man stays publicly labeled as 10 until enough women independently agree he deserves the Grade A badge."
  },
  {
    title: "Proof Of Action",
    body: "Verified meetups expand access. The app rewards real plans and real follow-through, not empty chats."
  }
];

export const boards = {
  marcus: {
    strategy: "Marcus is still open, but he moves women into a shortlist quickly after two strong signals.",
    reward: "Convert Marcus to a verified meetup and you unlock a premium signal slot next week.",
    rivals: [
      {
        alias: "Muse 03",
        herAttention: "Aggressive",
        hisAttention: "High",
        status: "Shortlisted"
      },
      {
        alias: "Muse 07",
        herAttention: "Steady",
        hisAttention: "Warm",
        status: "Watching"
      },
      {
        alias: "Muse 11",
        herAttention: "Light",
        hisAttention: "Low",
        status: "Fading"
      }
    ]
  },
  julian: {
    strategy: "Julian is open to new signals and rewards reliability more than flash.",
    reward: "Women who convert consistent men gain stronger filter access and better queue visibility.",
    rivals: [
      {
        alias: "Muse 02",
        herAttention: "Steady",
        hisAttention: "Steady",
        status: "Open"
      },
      {
        alias: "Muse 08",
        herAttention: "Aggressive",
        hisAttention: "Warm",
        status: "Rising"
      }
    ]
  },
  elias: {
    strategy: "Elias is competitive. Women with strong scores need fast follow-through to stay relevant.",
    reward: "High-value conversions create bigger signal multipliers because the demand curve is steeper.",
    rivals: [
      {
        alias: "Muse 01",
        herAttention: "Aggressive",
        hisAttention: "High",
        status: "Shortlisted"
      },
      {
        alias: "Muse 04",
        herAttention: "Steady",
        hisAttention: "Warm",
        status: "Watching"
      },
      {
        alias: "Muse 09",
        herAttention: "Light",
        hisAttention: "Low",
        status: "Open"
      }
    ]
  }
};

export const meetupSteps = [
  "Both users accept a date plan with time and venue.",
  "A temporary location window opens shortly before the meeting.",
  "Both devices confirm arrival near the venue.",
  "A rotating in-person code or QR handshake verifies the meetup.",
  "Both users gain reputation updates and new access if the meetup is confirmed."
];

export const trustGates = [
  {
    title: "Underage Shield",
    body: "DOB gate, phone verification, government ID verification, selfie liveness, and manual review for suspicious retries.",
    metric: "18+ hard gate"
  },
  {
    title: "Bot Shield",
    body: "Device reputation, behavior velocity scoring, selfie liveness, reply-pattern scoring, and quarantine before full ban.",
    metric: "Layered bot score"
  },
  {
    title: "Conversation Cap",
    body: "Women get 30 two-way exchanges per thread before Proximity Clear is required to keep the thread moving.",
    metric: "30 exchanges"
  }
];

export const conversationPolicy = {
  title: "Proximity Clear",
  body: "When a woman and a man hit 30 two-way exchanges, the thread freezes unless she schedules a live date or initiates in-person verification.",
  bullets: [
    "30 two-way exchanges per thread",
    "Read-only lock until next real-world action",
    "Repeated stall behavior lowers credibility",
    "Verified dates reopen momentum and unlock more access"
  ]
};

export const publicThreads = [
  {
    pair: "Sade x Marcus",
    stage: "18 / 30 exchanges",
    status: "Hot thread",
    visibility: "Public pair only"
  },
  {
    pair: "Ari x Elias",
    stage: "27 / 30 exchanges",
    status: "Near Proximity Clear",
    visibility: "Public pair only"
  },
  {
    pair: "Noelle x Julian",
    stage: "8 / 30 exchanges",
    status: "Early",
    visibility: "Public pair only"
  }
];

export const liveDates = [
  {
    pair: "Ari x Julian",
    venue: "Rooftop lounge, Buckhead",
    time: "Tonight, 8:30 PM",
    status: "Queue #1",
    clear: "Proximity window opens in 42m"
  },
  {
    pair: "Sade x Marcus",
    venue: "Steakhouse district, Midtown",
    time: "Tonight, 9:15 PM",
    status: "Live",
    clear: "Both devices checked in"
  },
  {
    pair: "Noelle x Elias",
    venue: "Art walk, Wynwood",
    time: "Tomorrow, 7:00 PM",
    status: "Queue #3",
    clear: "Awaiting dual confirmation"
  }
];

export const proximityWomen = [
  {
    name: "Sade",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    distance: "2.1 miles",
    likelihoodToRespond: "92%",
    likelihoodToCarryConversation: "88%",
    meetupBadge: "Met at least once",
    note: "High reply consistency and low ghost rate."
  },
  {
    name: "Ari",
    photo:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
    distance: "4.4 miles",
    likelihoodToRespond: "84%",
    likelihoodToCarryConversation: "91%",
    meetupBadge: "Met at least once",
    note: "Strong conversation depth and high schedule conversion."
  },
  {
    name: "Noelle",
    photo:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    distance: "6.8 miles",
    likelihoodToRespond: "76%",
    likelihoodToCarryConversation: "79%",
    meetupBadge: "No meetup yet",
    note: "Active in chat, but still building a real-world track record."
  }
];

export const adMessages = [
  "Founding banner: one bottom slot, no takeover ads, premium local partners only.",
  "Operating cost banner: discreet bottom placement, never over chats or live-date proof.",
  "Founders' monetization rule: low-frequency bottom banners only, tuned to keep the lights on."
];
