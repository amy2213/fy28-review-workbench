export const VERSION="FY28-appendix-screen-0.1";
export const CATALOG={
  "GEN": [
    {
      "id": "GEN-FA",
      "name": "Financial Assistance",
      "authority": "Annex B, Appendix 1, p.3",
      "services": [
        "Mortgage",
        "Rent",
        "Utilities",
        "SNAP grocery food",
        "Local public transit",
        "Primary privately owned vehicle assistance",
        "Veteran funeral/interment"
      ],
      "questions": [
        "Does the project provide temporary essential financial relief? Does it verify financial need?",
        "Is the beneficiary an eligible veteran, dependent or surviving spouse, and the named person on the relevant bill?",
        "Are caps applied per beneficiary household per grant period where stated?"
      ],
      "exclusions": [
        "Shelter nights and temporary housing (Homeless Services)",
        "Rehabilitation facility rent",
        "General vehicle maintenance",
        "Indigent veteran funeral services, receptions and celebrations of life"
      ],
      "limits": [
        {
          "item": "Mortgage",
          "dollars": 4000,
          "months": 3
        },
        {
          "item": "Rent",
          "dollars": 4000,
          "months": 3
        },
        {
          "item": "Utilities",
          "dollars": 2000,
          "months": 3
        },
        {
          "item": "SNAP groceries",
          "dollars": 2000,
          "months": 3
        },
        {
          "item": "Public transit",
          "dollars": 1000,
          "months": 3
        },
        {
          "item": "Vehicle assistance",
          "dollars": 3000,
          "months": 3
        },
        {
          "item": "Funeral/interment",
          "dollars": 6000
        }
      ],
      "stageNotes": []
    },
    {
      "id": "GEN-FOOD",
      "name": "Food",
      "authority": "Annex B, Appendix 1, pp.3–4",
      "services": [
        "Daily hot meal delivery",
        "Frozen/prepackaged meal delivery where daily delivery limited",
        "Food locker/pantry",
        "Nutritious food and hygiene products",
        "Certified service animal food",
        "Home safety/wellness checks associated with meal services"
      ],
      "questions": [
        "Are beneficiaries veterans, dependents or surviving spouses at or below 80% county MFI?",
        "Are meals or pantry items provided within the service scope?"
      ],
      "exclusions": [
        "Domesticated pet food (not certified service animal food)"
      ],
      "limits": [],
      "stageNotes": []
    },
    {
      "id": "GEN-ELDER",
      "name": "Elder Care",
      "authority": "Annex B, Appendix 1, p.4",
      "services": [
        "In-home personal care",
        "Housekeeping/cooking/meal preparation",
        "Assistive technology",
        "Door-to-door medical appointment or medication retrieval transportation"
      ],
      "questions": [
        "Does service support independent living and aging in place?",
        "Are eligible beneficiaries at or below 80% county MFI?"
      ],
      "exclusions": [],
      "limits": [],
      "stageNotes": []
    },
    {
      "id": "GEN-HOMELESS",
      "name": "Homeless",
      "authority": "Annex B, Appendix 1, pp.4–5",
      "services": [
        "Shelter",
        "Temporary housing/motels",
        "Transitional HUD/VASH housing rent and utilities",
        "Basic household goods",
        "Local transportation",
        "Assistive technology",
        "Government identification documents",
        "SNAP groceries",
        "Pantry food/hygiene",
        "Prepared meal services"
      ],
      "questions": [
        "Are beneficiaries homeless or transitioned from homelessness within the appendix definition?",
        "Does organization have access to HMIS covering service counties?",
        "Are eligible financial-assistance recipients named on the relevant agreement or bill?"
      ],
      "exclusions": [],
      "limits": [
        {
          "item": "Temporary housing",
          "months": 3
        }
      ],
      "stageNotes": [
        "HMIS service documentation is required for reimbursement. Do not require individual future client reimbursement records at application review.",
        "Prepared meals reimbursed at unit cost."
      ]
    },
    {
      "id": "GEN-VOC",
      "name": "Vocational & Trade Skills Training",
      "authority": "Annex B, Appendix 1, pp.5–6",
      "services": [
        "Trade skills training",
        "Post-training job placement",
        "Interview attire/uniforms/work clothing/safety shoes",
        "Employer-required tools"
      ],
      "questions": [
        "Are beneficiaries eligible veterans, dependents or surviving spouses?",
        "Have GI Bill benefits been exhausted for training?",
        "Does training avoid duplication of TVC services?",
        "Are tools/uniforms required within the first 90 days and not employer-provided?"
      ],
      "exclusions": [
        "Soft skills, resume writing, interview preparation and job search",
        "Higher education tuition/books/fees"
      ],
      "limits": [
        {
          "item": "Trade training",
          "months": 6
        },
        {
          "item": "Individual tools",
          "dollars": 5000
        }
      ],
      "stageNotes": []
    },
    {
      "id": "GEN-LEGAL",
      "name": "Pro Bono Legal",
      "authority": "Annex B, Appendix 1, p.6",
      "services": [
        "Elder law",
        "Business law",
        "Estate planning",
        "Consumer financial protection",
        "Family law",
        "Real estate",
        "Notary",
        "Debt collection/bankruptcy",
        "Discharge status linked to service-related PTSD or MST",
        "Landlord/tenant disputes"
      ],
      "questions": [
        "Is the applicant a legal service organization providing civil legal services?",
        "Are beneficiaries veterans, active-duty US armed forces members or members of the state military forces as specified?",
        "For discharge characterization, is the required PTSD/MST link established?"
      ],
      "exclusions": [
        "Criminal defense and Veterans Courts",
        "Disability claims activities",
        "Civil suits against government",
        "Services with government as actual or potential adversary",
        "Informational clinics without legal consultations/services"
      ],
      "limits": [],
      "stageNotes": []
    },
    {
      "id": "GEN-TRANS",
      "name": "Transportation",
      "authority": "Annex B, Appendix 1, p.7",
      "services": [
        "Local third-party bus/cab/rideshare/train fares",
        "Organizational fleet mileage",
        "Fleet maintenance, registration, insurance, fuel",
        "Drivers transporting beneficiaries"
      ],
      "questions": [
        "Does transportation support basic needs, work, school, medical appointments or other non-social activities?",
        "Are fleet mileage and maintenance calculated using applicable GSA rate and cap?"
      ],
      "exclusions": [
        "Social events or activities"
      ],
      "limits": [
        {
          "item": "Fleet miscellaneous maintenance per vehicle per grant period",
          "dollars": 1000
        }
      ],
      "stageNotes": []
    },
    {
      "id": "GEN-AT",
      "name": "Assistive Technology",
      "authority": "Annex B, Appendix 1, p.7",
      "services": [
        "Assistive technology equipment purchase",
        "Reconditioning used/donated equipment",
        "Repair or replacement of equipment parts"
      ],
      "questions": [
        "Does equipment support beneficiary functional capabilities and independent living?",
        "Is equipment for eligible beneficiaries rather than organizational property?"
      ],
      "exclusions": [
        "Home, structure or vehicle modifications/repairs including adaptive technology"
      ],
      "limits": [
        {
          "item": "Assistive technology equipment purchase",
          "dollars": 5000
        }
      ],
      "stageNotes": []
    },
    {
      "id": "GEN-PET",
      "name": "Veterinary Care and Pet Lodging",
      "authority": "Annex B, Appendix 1, pp.7–8",
      "services": [
        "Licensed pet boarding",
        "Veterinary care or lodging at veterinary facility",
        "Immunizations needed for boarding"
      ],
      "questions": [
        "Is beneficiary undergoing or seeking medical treatment outside the community and unable to travel with pet?",
        "Does the organization verify treatment/surgery need?",
        "Is the pet an eligible domestic animal living in the beneficiary household?"
      ],
      "exclusions": [],
      "limits": [],
      "stageNotes": []
    }
  ],
  "HTX": [
    {
      "id": "HTX-HOME",
      "name": "Housing for Texas Heroes",
      "authority": "Annex B, Appendix 2, pp.3–4, 12–15",
      "services": [
        "Accessibility modifications",
        "Critical repairs addressing dangerous conditions or wind/water entry",
        "Roof/foundation/plumbing/electrical/HVAC repairs when within qualifying scope",
        "Accessibility ramps and walkways",
        "Service-animal fence",
        "Drainage preventing water entry",
        "Weather-damage repair and painting",
        "Comparable appliance repairs/replacement as listed"
      ],
      "questions": [
        "Does the work meet accessibility, safety or weather-protection purposes rather than cosmetic improvement?",
        "Does the proposed program serve low-income veterans or surviving spouses (at or below 80% county MFI)?",
        "Does the program provide for Texas primary residence, ownership, loan/tax status and bankruptcy eligibility checks?",
        "Are exceptions referred to the Grant Officer when criteria cannot be met?"
      ],
      "exclusions": [
        "New additions/builds",
        "Non-primary residence repairs",
        "Energy-efficiency upgrades",
        "Gutters",
        "Aesthetic remodeling, flooring or painting",
        "Deck/landing without medical necessity",
        "Fence unless for service animal",
        "Landscaping/yard cleanup"
      ],
      "limits": [
        {
          "item": "Maximum reimbursement per beneficiary household",
          "dollars": 35000
        }
      ],
      "stageNotes": [
        "100% ownership and primary residence verification before committing to/beginning project; current loans and taxes also checked. Appendix p.3 recognizes county tax deferral; p.4 describes current status and exception discussion.",
        "Before/after photos, project form and checklist concern project/reimbursement documentation, not completed future-client records at application screening."
      ]
    }
  ],
  "VMH": [
    {
      "id": "VMH-CLINICAL",
      "name": "Clinical Counseling",
      "authority": "Annex B, Appendix 3, pp.3–4",
      "services": [
        "Evidence-based treatment of diagnosed/co-occurring conditions",
        "Trauma/stress, anxiety, mood, suicidal ideation, substance use, adjustment",
        "Marriage/family/relationship and child/youth/military-family counseling",
        "Initial assessments/diagnostic evaluations",
        "Relevant EBP treatment plans"
      ],
      "questions": [
        "Does the application specify EBP modalities and diagnosed conditions?",
        "Is counseling provided by or under a Texas LMHP within license scope?",
        "Are LPC associates, LMSWs and LMFT associates under active applicable supervision?",
        "Are provider credentials included as required at application stage?"
      ],
      "exclusions": [],
      "limits": [],
      "stageNotes": [
        "Credentials: separate §5.5(f) eligibility check is outside this six-rule module. Initial diagnosis/treatment planning under Texas LMHP; preferably in person. Outcome reporting is operational."
      ]
    },
    {
      "id": "VMH-EXPERIENTIAL",
      "name": "Experiential Therapy",
      "authority": "Annex B, Appendix 3, pp.4–6",
      "services": [
        "Creative arts therapy (art, dance, drama, music)",
        "Recreation therapy based on assessed needs (individual/team sports)",
        "Equine-assisted therapy/interventions and horsemanship",
        "Adventure therapy in nature (e.g., climbing, sailing, rafting)"
      ],
      "questions": [
        "Is the service therapeutic rather than general recreation?",
        "Is the provider certified for the specific modality and authorized to practice in Texas as applicable?",
        "Are beneficiaries veterans and sessions in person, individual or group-based?",
        "Are provider certifications supplied with application?"
      ],
      "exclusions": [
        "Purchase of equipment, supplies or animals to conduct therapy"
      ],
      "limits": [],
      "stageNotes": [
        "Expense prohibition is not by itself proof that an otherwise qualifying therapeutic service is out of scope."
      ]
    },
    {
      "id": "VMH-DOG",
      "name": "Service Dog Program",
      "authority": "Annex B, Appendix 3, pp.6–7",
      "services": [
        "Fully trained service dogs for veterans diagnosed with PTSD, TBI or MST",
        "Training, follow-up and replacement services as specified"
      ],
      "questions": [
        "Is organization an ADI-accredited nonprofit with Texas business authorization and demonstrated relevant veteran experience?",
        "Does it provide professional training, follow-up, ADA compliance, veterinary fitness evaluation, beneficiary training and regular assessments?",
        "Can it provide a replacement in the circumstances and four-year period specified?"
      ],
      "exclusions": [
        "Charges to veteran for program goods/services"
      ],
      "limits": [],
      "stageNotes": [
        "ADI accreditation is separately addressed in RFA §5.5(j); do not merge it into project fit automatically."
      ]
    }
  ],
  "VTC": [
    {
      "id": "VTC-COURT",
      "name": "Veterans Treatment Court",
      "authority": "Annex B, Appendix 4, p.2",
      "services": [
        "Substance abuse detection/testing/monitoring",
        "Probation officer, bailiff and program/court coordinator",
        "Texas LMHP clinical counseling with EBP",
        "Participant mortgage/rent/utilities assistance",
        "Participant transit, vehicle fuel/insurance/loan/repairs",
        "Inpatient/outpatient substance abuse treatment",
        "Specified conference expenses as supporting costs"
      ],
      "questions": [
        "Is applicant an eligible local-government unit with VTC under Texas Government Code §124.001–124.006?",
        "Are services for veterans participating in VTC, not graduates on extended probation?",
        "If CSCD participates, is collaboration with VTC established?",
        "Are counseling provider, assistance limits and conference conditions satisfied?",
        "Is only one grant awarded per VTC program?"
      ],
      "exclusions": [
        "Marketing/outreach costs",
        "Direct administrative support staff (IDC may be used)",
        "General vehicle maintenance",
        "VMH grant serving only VTC participants"
      ],
      "limits": [
        {
          "item": "Mortgage/rent",
          "dollars": 4000,
          "months": 3
        },
        {
          "item": "Utilities",
          "dollars": 2000,
          "months": 3
        },
        {
          "item": "Vehicle loan payments",
          "dollars": 3000,
          "months": 3
        },
        {
          "item": "Vehicle repairs",
          "dollars": 3000
        },
        {
          "item": "NADCP/TASC conferences",
          "maxParticipants": 4,
          "maxRequestPercent": 5
        }
      ],
      "stageNotes": [
        "Conference allowance is a supporting cost, not a separate client service."
      ]
    }
  ]
};
