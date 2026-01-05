/* 
  HANDS DATABASE
  To add a new hand:
  1. Copy a block between the curly braces { ... },
  2. Paste it inside the hands array.
  3. Change the category, id, and auction details.
  
  Bids format: "1S", "2H", "1NT", "Pass", "Dbl"
*/

const bridgeData = [
  // --- SECTION: Standard Openings ---
  {
    id: "std-01",
    category: "Standard Openings",
    auction: [
      { bid: "1NT", explanation: "Balanced hand, 15-17 HCP. May have a 5-card major." },
      { bid: "Pass", explanation: "" },
      { bid: "2C", explanation: "Stayman. Asks opener for a 4-card major." },
      { bid: "Pass", explanation: "" },
      { bid: "2D", explanation: "Denies a 4-card major." }
    ]
  },

  // --- SECTION: Jacoby 2NT ---
  // Based on Sept/Oct 2004 PDF
  {
    id: "j2nt-01",
    category: "Jacoby 2NT",
    auction: [
      { bid: "1S", explanation: "Opening bid. 5+ Spades, 13+ points." },
      { bid: "Pass", explanation: "" },
      { bid: "2NT", explanation: "Jacoby 2NT. Artificial, Game Forcing. Shows 4+ card support and 13+ dummy points." },
      { bid: "Pass", explanation: "" },
      { bid: "3D", explanation: "Opener shows a singleton or void in Diamonds." }
    ]
  },
  {
    id: "j2nt-02",
    category: "Jacoby 2NT",
    auction: [
      { bid: "1H", explanation: "Opening bid. 5+ Hearts." },
      { bid: "Pass", explanation: "" },
      { bid: "2NT", explanation: "Jacoby 2NT. Artificial, Game Forcing support." },
      { bid: "Pass", explanation: "" },
      { bid: "3NT", explanation: "Opener has a medium hand (15-17 pts) and NO shortness (no singletons/voids)." }
    ]
  },
  {
    id: "j2nt-03",
    category: "Jacoby 2NT",
    auction: [
      { bid: "1S", explanation: "Opening bid." },
      { bid: "Pass", explanation: "" },
      { bid: "2NT", explanation: "Jacoby 2NT." },
      { bid: "Pass", explanation: "" },
      { bid: "4C", explanation: "Opener shows a GOOD 5-card side suit in Clubs (2 of top 3 or 3 of top 5 honors)." }
    ]
  },

  // --- SECTION: Splinter Raises ---
  // Based on Nov/Dec 2004 PDF
  {
    id: "spl-01",
    category: "Splinter Raises",
    auction: [
      { bid: "1S", explanation: "Opening bid." },
      { bid: "Pass", explanation: "" },
      { bid: "4H", explanation: "Splinter Raise. Double jump shift. Shows 4+ Spades, Game Forcing values (13-16 dummy pts), and a singleton or void in Hearts." }
    ]
  },
  {
    id: "spl-02",
    category: "Splinter Raises",
    auction: [
      { bid: "1D", explanation: "Opening Bid." },
      { bid: "Pass", explanation: "" },
      { bid: "1S", explanation: "Response." },
      { bid: "Pass", explanation: "" },
      { bid: "4C", explanation: "Splinter by OPENER. Shows 4-card spade support, 19-21 pts (enough for game opposite possible 6 pts), and singleton/void in Clubs." }
    ]
  },

  // --- SECTION: Reverse Drury ---
  // Based on Jan/Feb 2005 PDF
  {
    id: "dru-01",
    category: "Reverse Drury",
    auction: [
      { bid: "Pass", explanation: "Passed hand (fewer than 13 pts)." },
      { bid: "Pass", explanation: "" },
      { bid: "1S", explanation: "Opened in 3rd seat. May be light (10-12 pts) or full opener." },
      { bid: "Pass", explanation: "" },
      { bid: "2C", explanation: "Drury. Artificial. Shows 3+ card support and maximum passed hand (10-11 pts). Asks if opener is light." },
      { bid: "Pass", explanation: "" },
      { bid: "2S", explanation: "Opener signs off. Shows a sub-minimum (light) opening. Not interested in game." }
    ]
  },
  {
    id: "dru-02",
    category: "Reverse Drury",
    auction: [
      { bid: "Pass", explanation: "Passed hand." },
      { bid: "Pass", explanation: "" },
      { bid: "1H", explanation: "3rd seat opening." },
      { bid: "Pass", explanation: "" },
      { bid: "2C", explanation: "Drury. Fit and invite." },
      { bid: "Pass", explanation: "" },
      { bid: "2D", explanation: "Shows a full opening hand. NOT light. Any bid other than 2 of the major shows a full opener." }
    ]
  },

  // --- SECTION: Fourth Suit Forcing ---
  // Based on Sept/Oct 2006 PDF
  {
    id: "fsf-01",
    category: "Fourth Suit Forcing",
    auction: [
      { bid: "1D", explanation: "Opening bid." },
      { bid: "Pass", explanation: "" },
      { bid: "1H", explanation: "Response." },
      { bid: "Pass", explanation: "" },
      { bid: "1S", explanation: "Opener's rebid." },
      { bid: "Pass", explanation: "" },
      { bid: "2C", explanation: "Fourth Suit Forcing. Artificial and Game Forcing. Asks opener for more info (stopper for NT or 3-card support for responder's suit)." }
    ]
  },

  // --- SECTION: Opener's Reverse ---
  // Based on March/April 2009 PDF
  {
    id: "oprev-01",
    category: "Opener's Reverse",
    auction: [
      { bid: "1D", explanation: "Opener bids longest suit first." },
      { bid: "Pass", explanation: "" },
      { bid: "1S", explanation: "Responder bids 4-card suit." },
      { bid: "Pass", explanation: "" },
      { bid: "2H", explanation: "Reverse. 17+ pts (Grant Standard). Forcing for 1 round. Shows 5+ Diamonds and 4 Hearts (First suit longer than second)." }
    ]
  },

  // --- SECTION: Responder's Reverse ---
  // Based on May/June 2009 PDF
  {
    id: "resprev-01",
    category: "Responder's Reverse",
    auction: [
      { bid: "1C", explanation: "Opening bid." },
      { bid: "Pass", explanation: "" },
      { bid: "1D", explanation: "Response." },
      { bid: "Pass", explanation: "" },
      { bid: "1NT", explanation: "Opener shows balanced hand 12-14." },
      { bid: "Pass", explanation: "" },
      { bid: "2H", explanation: "Responder's Reverse. New suit at 2-level higher than first suit. Shows 13+ pts and is Game Forcing." }
    ]
  }
];