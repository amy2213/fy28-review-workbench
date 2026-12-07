// Fictional classifications are test inputs, not policy conclusions.
export const fixtures=[
  {
    "category": "GEN",
    "branch": "GEN-FOOD",
    "service": "Food pantry",
    "current": "Previously operated a food pantry.",
    "proposed": "Provide pantry food to eligible beneficiaries.",
    "rows": [
      [
        "DCS",
        "Pantry food",
        80000,
        false,
        false
      ],
      [
        "Supplies",
        "Pantry supplies",
        20000,
        false,
        false
      ]
    ],
    "experience": "demonstrated",
    "scope": "within",
    "expected": [
      "TRUE",
      "FALSE",
      "FALSE",
      "FALSE",
      "FALSE",
      "FALSE"
    ]
  },
  {
    "category": "HTX",
    "branch": "HTX-HOME",
    "service": "Cosmetic remodeling",
    "current": "No prior cosmetic remodeling experience.",
    "proposed": "Provide cosmetic kitchen remodeling.",
    "rows": [
      [
        "Salary & Fringe",
        "Staff",
        75000,
        false,
        false
      ],
      [
        "DCS",
        "Contracted cosmetic remodel",
        25000,
        true,
        true
      ]
    ],
    "experience": "none",
    "scope": "outside",
    "expected": [
      "FALSE",
      "FALSE",
      "TRUE",
      "TRUE",
      "TRUE",
      "FALSE"
    ]
  },
  {
    "category": "VMH",
    "branch": "VMH-CLINICAL",
    "service": "Clinical counseling",
    "current": "Previously provided clinical counseling.",
    "proposed": "Provide clinical counseling.",
    "rows": [
      [
        "Salary & Fringe",
        "Staff counselor",
        60000,
        false,
        false
      ],
      [
        "DCS",
        "Contract counselor",
        40000,
        false,
        true
      ]
    ],
    "experience": "demonstrated",
    "scope": "within",
    "pair": true,
    "ai": true,
    "expected": [
      "FALSE",
      "FALSE",
      "FALSE",
      "FALSE",
      "TRUE",
      "TRUE"
    ]
  },
  {
    "category": "VTC",
    "branch": "VTC-COURT",
    "service": "Court coordination",
    "current": "Previously coordinated veteran court services.",
    "proposed": "Provide veteran court coordination.",
    "rows": [
      [
        "Salary & Fringe",
        "Court coordinator",
        70000,
        false,
        false
      ],
      [
        "ODC",
        "Marketing and outreach",
        30000,
        true,
        false
      ]
    ],
    "experience": "demonstrated",
    "scope": "within",
    "expected": [
      "TRUE",
      "TRUE",
      "FALSE",
      "FALSE",
      "FALSE",
      "FALSE"
    ]
  }
];
