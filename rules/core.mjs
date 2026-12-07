export const RULE_VERSION="FY28-public-core-0.1";
export const RULES=[
  {
    "id": "ELIG-005G",
    "authority": "RFA §5.5(g), p.15",
    "method": "code",
    "test": "IDC, all Supplies, conference/training Travel, and ODC marketing and outreach, printing, phone service, postage and shipping, professional dues, software, website total at least 20% of requested funding."
  },
  {
    "id": "ELIG-005H",
    "authority": "RFA §5.5(h), p.15; §§3.9–3.10; applicable appendix",
    "method": "hybrid",
    "test": "Unallowable and prohibited budgeted costs exceed 25% of requested funding. Costs up to and including 25% remain subject to Executive Director reduction. Do not estimate unsupported costs."
  },
  {
    "id": "ELIG-005I",
    "authority": "RFA §5.5(i), p.16; §2; Annex B applicable appendix",
    "method": "review",
    "test": "Proposed services are not outlined in the RFA or applicable appendices."
  },
  {
    "id": "RISK-011",
    "authority": "RFA Table B, Risk 11, p.17",
    "method": "review",
    "test": "Organization applies to provide services for which it illustrates no experience."
  },
  {
    "id": "RISK-012",
    "authority": "RFA Table B, Risk 12, p.17",
    "method": "review",
    "test": "Organization will use grant funds to contract or purchase client services."
  },
  {
    "id": "RISK-013",
    "authority": "RFA Table B, Risk 13, p.17",
    "method": "review",
    "test": "Similar services are budgeted under two separate budget categories."
  }
];
export const CATEGORIES={
  "GEN": {
    "appendix": 1,
    "scope": [
      "Financial Assistance",
      "Food",
      "Elder Care",
      "Homeless",
      "Vocational & Trade Skills Training",
      "Pro Bono Legal",
      "Transportation",
      "Assistive Technology",
      "Veterinary Care and Pet Lodging"
    ]
  },
  "HTX": {
    "appendix": 2,
    "scope": [
      "Housing for Texas Heroes"
    ]
  },
  "VMH": {
    "appendix": 3,
    "scope": [
      "Clinical Counseling",
      "Experiential Therapy",
      "Service Dog Program"
    ]
  },
  "VTC": {
    "appendix": 4,
    "scope": [
      "Veterans Treatment Court"
    ]
  }
};
