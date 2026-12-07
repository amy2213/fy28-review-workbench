export const SCREEN=[
  [
    "3.9(a,b,f,n)",
    "Capital assets and facilities",
    "Is this a capital acquisition, lease or improvement? Is the asset in Texas? Verify the applicable HTX exception, not a blanket exemption.",
    "capital|construction|facility|facilities|building|vehicle|trailer|renovation|roof"
  ],
  [
    "3.9(c,d,e)",
    "Subgranting and cash equivalents",
    "Is money awarded to another organization, or distributed as cash, gift cards or prepaid cards? Distinguish purchased services from subgranting.",
    "subgrant|gift card|prepaid|cash"
  ],
  [
    "3.9(g,h,j,k,l,m)",
    "Other prohibited purposes",
    "Check scholarships, child support, political contributions, medical costs and stipends.",
    "scholarship|child support|politic|campaign|medical|prescription|stipend"
  ],
  [
    "3.9(i,o)",
    "Project necessity and governing standards",
    "Does the cost support the project and comply with applicable grant agreement, fiscal guidelines and governing standards?"
  ],
  [
    "3.10(a,kk)",
    "Compensation and governing body",
    "Is city/county compensation supplanted, or is a governing body member employed or budgeted as staff?",
    "salary|personnel|director|board|employee|coordinator"
  ],
  [
    "3.10(b–e,ii)",
    "Duplication and overlapping grants",
    "Does the project duplicate TVC services or contracts, or exclusively serve clients already served under another TVC grant?"
  ],
  [
    "3.10(f,g)",
    "Equipment and vehicle leases",
    "For grantee equipment, is per-unit cost at least $2,000 AND useful life over one year? Check vehicle purchase/capital lease prohibition and prior approval for operational leases.",
    "equipment|computer|laptop|vehicle|lease|hardware"
  ],
  [
    "3.10(h,i,j,k)",
    "Approval-dependent costs and preparation",
    "Check unsupported/unbudgeted project costs, client services for compensated employees/contractors, grant preparation, honoraria; verify any required approval.",
    "grant preparation|honorari|contractor|employee"
  ],
  [
    "3.10(l,m,n,x,ff)",
    "Payments, debt and taxes",
    "Check alimony, court/settlement payments, special assessments/federal income taxes, creditor status and whether escrow/property tax/insurance appears in the mortgage statement.",
    "alimony|court|settlement|tax|debt|mortgage|escrow|insurance"
  ],
  [
    "3.10(o,p,q,ee)",
    "Fringe and bonuses",
    "Check release time, accrued-leave payouts and salary incentives.",
    "fringe|bonus|leave|salary"
  ],
  [
    "3.10(r,w)",
    "Indirect cost and administrative duties",
    "Check the IDC limit and basis against Annex B; administrative duties belong under IDC where allowed. Do not assume the denominator is the total request.",
    "idc|indirect|administrat|facilities"
  ],
  [
    "3.10(s,t,u)",
    "Beneficiary payments and training costs",
    "Check direct beneficiary payments, higher-education tuition/books/fees and employer-provided or non-required tools/uniforms.",
    "tuition|uniform|tool|payment|book"
  ],
  [
    "3.10(v,w,z,aa,bb,jj)",
    "Staff duties and supporting processes",
    "Distinguish direct services from overall oversight, intake, case management and program-fit evaluation. Check the nondedicated staff allocation limit; verify supported cost allocation.",
    "director|manager|intake|case management|supervis|salary|coordinator|counselor"
  ],
  [
    "3.10(y)",
    "Travel boundary",
    "Is travel outside the continental United States? Verify category-specific travel limits.",
    "travel|conference|training"
  ],
  [
    "3.10(cc,dd,ll)",
    "Firearms, furniture and supplies",
    "Check firearms-related services, office furniture and equipment/supplies used to conduct services; expendable supplies may be allowable subject to approval.",
    "firearm|ammunition|furniture|suppl|equipment"
  ],
  [
    "3.10(gg,hh,mm)",
    "Program income and client scope",
    "Check client charges, program income and services solely for justice-involved/incarcerated clients against the applicable VTC scope.",
    "fee|income|buy-in|justice|incarcerat"
  ]
];
export const APPENDIX={
  "GEN": "Appendix 1: check selected service, beneficiary requirements, service limits and exceptions.",
  "HTX": "Appendix 2: verify qualifying home modifications/critical repairs, eligibility and limits; distinguish capital exception from unrelated costs.",
  "VMH": "Appendix 3: check selected clinical counseling, experiential therapy or service dog scope, applicable provider conditions and restrictions.",
  "VTC": "Appendix 4: check eligible court personnel, treatment, detection, financial assistance, transportation and conference conditions."
};
export function hints(row){const t=[row.category,row.item,row.source].join(" ").toLowerCase();return SCREEN.filter(r=>r[3]&&new RegExp(r[3],"i").test(t)).map(r=>({citation:"RFA §"+r[0],title:r[1],question:r[2]}))}
