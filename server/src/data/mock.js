export const summary = {
  name: "GradeA API",
  version: "0.1.0",
  positioning: "Women-led scoring, Grade A consensus tiers, limited contact budgets, and verified meetup loops.",
  theme: "black-and-gold",
  alertThreshold: 5
};

export const rules = {
  notificationThreshold: 5,
  baseOutgoingSlots: 3,
  meetupRewardSlots: 2,
  visibleBoardCap: 5,
  maxTwoWayExchanges: 30,
  gradeAThreshold: 50
};

export const men = [
  {
    id: "marcus",
    name: "Marcus Cole",
    age: 31,
    city: "Atlanta",
    desirabilityScore: 9.2,
    publicTier: "Grade A",
    gradeAVotes: 54,
    credibilityScore: 91,
    verifiedMeetups: 12,
    headline: "Restaurant owner, weekend traveler, sharp dresser."
  },
  {
    id: "julian",
    name: "Julian Price",
    age: 29,
    city: "Dallas",
    desirabilityScore: 8.4,
    publicTier: "10",
    gradeAVotes: 16,
    credibilityScore: 94,
    verifiedMeetups: 16,
    headline: "Fitness coach with calm energy and strong follow-through."
  },
  {
    id: "elias",
    name: "Elias Ward",
    age: 34,
    city: "Miami",
    desirabilityScore: 9.5,
    publicTier: "10",
    gradeAVotes: 39,
    credibilityScore: 87,
    verifiedMeetups: 9,
    headline: "Creative director, high social proof, selective with time."
  }
];

export const boards = {
  marcus: {
    strategy: "Open, but moves to shortlist quickly after strong signals.",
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
      }
    ]
  },
  julian: {
    strategy: "Lower drama, higher consistency, more room for new contenders.",
    rivals: [
      {
        alias: "Muse 02",
        herAttention: "Steady",
        hisAttention: "Steady",
        status: "Open"
      }
    ]
  },
  elias: {
    strategy: "Very competitive and highly selective.",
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
      }
    ]
  }
};

export const meetupVerification = {
  approach: "mutual scheduling + temporary location window + in-person confirmation handshake",
  steps: [
    "Create a scheduled date with venue and time.",
    "Open a temporary location window near the meetup start time.",
    "Confirm both users are near the venue.",
    "Complete a rotating code or QR handshake in person.",
    "Write the verification result and update reputation."
  ]
};

export const trustScreening = {
  underage: [
    "DOB gate during signup",
    "Phone verification before full activation",
    "Government ID age verification",
    "Selfie plus liveness check",
    "Manual review fallback for uncertain cases"
  ],
  bot: [
    "Device and IP reputation checks",
    "Selfie liveness onboarding friction",
    "Behavior velocity scoring",
    "Reply-pattern risk scoring",
    "Quarantine before hard ban"
  ],
  conversationCap: {
    maxTwoWayExchanges: 30,
    action: "Proximity Clear required to continue messaging"
  }
};

export const publicThreads = {
  visibilityPolicy: "Pair identities visible, direct message contents private",
  items: [
    {
      pair: "Sade x Marcus",
      stage: "18 / 30 exchanges",
      status: "Hot thread"
    },
    {
      pair: "Ari x Elias",
      stage: "27 / 30 exchanges",
      status: "Near Proximity Clear"
    },
    {
      pair: "Noelle x Julian",
      stage: "8 / 30 exchanges",
      status: "Early"
    }
  ]
};

export const liveDates = {
  queueVisible: true,
  items: [
    {
      pair: "Ari x Julian",
      venue: "Rooftop lounge, Buckhead",
      time: "Tonight, 8:30 PM",
      status: "Queue #1"
    },
    {
      pair: "Sade x Marcus",
      venue: "Steakhouse district, Midtown",
      time: "Tonight, 9:15 PM",
      status: "Live"
    },
    {
      pair: "Noelle x Elias",
      venue: "Art walk, Wynwood",
      time: "Tomorrow, 7:00 PM",
      status: "Queue #3"
    }
  ]
};

export const proximityWomen = {
  ratingModel: "algorithmic engagement signals, not male numeric ratings",
  items: [
    {
      name: "Sade",
      likelihoodToRespond: "92%",
      likelihoodToCarryConversation: "88%",
      meetupBadge: "Met at least once"
    },
    {
      name: "Ari",
      likelihoodToRespond: "84%",
      likelihoodToCarryConversation: "91%",
      meetupBadge: "Met at least once"
    },
    {
      name: "Noelle",
      likelihoodToRespond: "76%",
      likelihoodToCarryConversation: "79%",
      meetupBadge: "No meetup yet"
    }
  ]
};

export const bannerAds = {
  placement: "bottom",
  mode: "periodic",
  interruptionPolicy: "Never over direct messages, onboarding, or live verification steps"
};
