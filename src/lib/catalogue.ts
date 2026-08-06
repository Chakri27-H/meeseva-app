// Auto-extracted MeeSeva life-services catalogue (322 services across 15 life stages)
/* "partial" | "new" | "central" remain in the union because the extracted data
   below still carries them; the normalisation pass at the foot of this file
   collapses every item to "available" or "soon" before anything renders. */
export type Band = "available" | "partial" | "new" | "central" | "soon"

export type Service = {
  sl: string
  event: string
  trigger: string
  service: string
  dept: string
  status: string
  band: Band
}

export type Category = {
  id: string
  name: string
  icon: string
  tag: string
  items: Service[]
}

export const CATALOGUE: Category[] = [
  {
    "id": "A",
    "name": "Birth & early childhood",
    "icon": "👶",
    "tag": "From delivery to Anganwadi, everything a new parent needs.",
    "items": [
      {
        "sl": "1",
        "event": "Register a birth (birth certificate)",
        "trigger": "Within 21 days of birth (statutory); late registration allowed",
        "service": "GHMC: Birth Certificate; CDMA: Birth Certificate; Late Registration of Birth Certificate (by RDO)",
        "dept": "Municipality / Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "2",
        "event": "Child name inclusion in birth register",
        "trigger": "Any time after birth registration",
        "service": "GHMC / CDMA: Child Name Inclusion (below / after 1 year)",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "3",
        "event": "Correction in birth record",
        "trigger": "As and when error is spotted",
        "service": "GHMC: Correction in Birth or Death Certificate; CDMA: Birth Corrections",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "4",
        "event": "Non-availability certificate (birth)",
        "trigger": "When birth was not registered originally",
        "service": "GHMC / CDMA: Non-Availability Certificate (Birth)",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "5",
        "event": "Aadhaar enrolment for a newborn / child",
        "trigger": "As soon as possible after birth",
        "service": "Know Your Aadhaar; Aadhaar Seeding (full enrolment at UIDAI centre)",
        "dept": "UIDAI (Aadhaar)",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "6",
        "event": "Vaccination record & reminders (routine immunisation)",
        "trigger": "0 to 5 years per UIP schedule",
        "service": "Handled by Health Dept via U-WIN / ASHAs, not on MeeSeva",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "7",
        "event": "Newborn hearing screening",
        "trigger": "0 to 3 months",
        "service": "Handled by Health Dept: RBSK programme",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "8",
        "event": "Screening for birth defects (RBSK)",
        "trigger": "0 to 18 years, first contact usually as newborn",
        "service": "Handled by Health Dept: Rashtriya Bal Swasthya Karyakram",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "9",
        "event": "Pre-school / Anganwadi enrolment",
        "trigger": "Age 3 to 6 years",
        "service": "Handled by ICDS / Women & Child Welfare, not on MeeSeva",
        "dept": "Women & Child Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "10",
        "event": "KCR Kit for newborn",
        "trigger": "At institutional delivery",
        "service": "Handled by Health / Women & Child Welfare, not a MeeSeva front-end",
        "dept": "Health / WCD",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "11",
        "event": "Institutional delivery incentive",
        "trigger": "At childbirth in government hospital",
        "service": "Handled by Health Dept: JSY / JSSK",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "12",
        "event": "ABHA (Ayushman Bharat Health Account)",
        "trigger": "At any age; recommended from birth",
        "service": "Central Ministry of Health portal, abha.abdm.gov.in",
        "dept": "MoHFW (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "13",
        "event": "Sukanya Samriddhi girl-child savings account",
        "trigger": "Any age up to 10 for girl child",
        "service": "India Post / authorised banks",
        "dept": "Post / Finance (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "B",
    "name": "Education & learning",
    "icon": "🎓",
    "tag": "Scholarships, certificates, admissions and exam services.",
    "items": [
      {
        "sl": "14",
        "event": "EBC / income certificate for scholarship",
        "trigger": "Class 5 onwards, annual",
        "service": "EBC Certificate; Income Certificate for Fee Reimbursement",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "15",
        "event": "Community / caste certificate for education",
        "trigger": "For scholarship, reservation, admission",
        "service": "Integrated ST / SC & BC / BC-E Certificate; OBC Certificate; ISES Integrated Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "16",
        "event": "Pre-matric scholarship",
        "trigger": "Class 1 to 10 annually",
        "service": "Prematriculation Scholarship Service",
        "dept": "Social Welfare",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "17",
        "event": "Post-matric scholarship / fee reimbursement (SC/ST/BC/Minority)",
        "trigger": "After Class 10 through course",
        "service": "Student Scholarship (Fresh / Renewal); Income for Fee Reimbursement",
        "dept": "Social Welfare / Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "18",
        "event": "Duplicate marks memo (SSC / Intermediate)",
        "trigger": "On loss / damage of original",
        "service": "Duplicate Memo of Marks",
        "dept": "Education",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "19",
        "event": "Recounting of marks",
        "trigger": "Within stipulated post-result window",
        "service": "Recounting of Marks",
        "dept": "Education",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "20",
        "event": "Migration certificate (Board / University)",
        "trigger": "On transition between institutions / boards",
        "service": "Migration Certificate",
        "dept": "Education",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "21",
        "event": "School registration (private-school recognition: G2B)",
        "trigger": "At establishment; renewal periodic",
        "service": "School Registration",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "22",
        "event": "School admission (Class 1 / RTE / private / transitions)",
        "trigger": "Ages 5 to 6, 11, 14, 16",
        "service": "Handled by SE Dept: SchoolEdu Telangana portal",
        "dept": "School Education",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "23",
        "event": "Transfer Certificate / bonafide / conduct certificate",
        "trigger": "On school leaving / annually",
        "service": "Issued by individual school, no state-level MeeSeva service",
        "dept": "School Education",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "24",
        "event": "Free bicycle / uniform / textbook distribution",
        "trigger": "Beginning of academic year",
        "service": "Handled by SE Dept, not on MeeSeva",
        "dept": "School Education",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "25",
        "event": "Model school / KGBV / Gurukulam residential school admission (SC/ST/BC/Minority, clubbed)",
        "trigger": "Class 5 / 6 / 9 typically",
        "service": "Handled by respective Gurukulam Society, not on MeeSeva",
        "dept": "SC/ST/BC/Minority Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "26",
        "event": "Common Entrance Test registrations (TSEAMCET / TSPGECET / TSICET / TSLAWCET / TSCPGET)",
        "trigger": "Class 12 / Graduation onwards",
        "service": "Handled by TSCHE / respective test committee",
        "dept": "Higher Education",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "27",
        "event": "University / college admission (UG / PG)",
        "trigger": "After Class 12 / Graduation",
        "service": "Handled by respective university / DOST platform",
        "dept": "Higher Education",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "28",
        "event": "Post-matric hostel admission (SC/ST/BC/Minority, clubbed)",
        "trigger": "Class 11 onwards",
        "service": "Handled by respective Welfare Dept, separate portal",
        "dept": "SC/ST/BC/Minority Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "29",
        "event": "Foreign study scholarship (Ambedkar Overseas Vidya Nidhi / MJPT BC / minority overseas, clubbed)",
        "trigger": "For eligible PG students",
        "service": "Handled by respective Welfare Dept via epass",
        "dept": "SC/ST/BC/Minority Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "30",
        "event": "Skill development enrolment (TASK / TSSDP)",
        "trigger": "After Class 10 / 12",
        "service": "Handled by TASK / Skill Dev Mission, not on MeeSeva",
        "dept": "Labour / Skill Dev",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "31",
        "event": "Civil service / study circle coaching (SC/ST/BC/Minority, clubbed)",
        "trigger": "Graduate stage",
        "service": "Handled by respective Welfare Dept study circle",
        "dept": "SC/ST/BC/Minority Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "32",
        "event": "National Scholarship Portal (NSP) applications",
        "trigger": "Class 1 onwards annually",
        "service": "scholarships.gov.in: Central portal",
        "dept": "MoE / MSJE (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "33",
        "event": "PMKVY skill certification",
        "trigger": "After Class 10 / 12",
        "service": "pmkvyofficial.org: Central portal",
        "dept": "MSDE (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "C",
    "name": "Employment & livelihood",
    "icon": "💼",
    "tag": "Jobs, skilling, licences and livelihood support.",
    "items": [
      {
        "sl": "34",
        "event": "Register a shop / establishment under Labour Act",
        "trigger": "On starting a commercial establishment",
        "service": "Registration of Shop / Establishment",
        "dept": "Labour",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "35",
        "event": "Duplicate shop / establishment registration certificate",
        "trigger": "On loss / damage of original",
        "service": "Issuance of Duplicate Registration Certificate (Shop / Establishment)",
        "dept": "Labour",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "36",
        "event": "Notice of change (shop / establishment particulars)",
        "trigger": "On change of ownership / address",
        "service": "Notice of Change (Shop / Establishment)",
        "dept": "Labour",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "37",
        "event": "Trade licence (municipal, new & renewal)",
        "trigger": "On starting or annually",
        "service": "Trade Licence (initial); GHMC / WMC Trade Licence & Renewal",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "38",
        "event": "Money lending / pawn broker licence",
        "trigger": "On starting the business",
        "service": "Money Lending Licence; Pawn Broker's Licence",
        "dept": "District Admin",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "39",
        "event": "Mineral concession / mining lease",
        "trigger": "On applying to extract minerals",
        "service": "Mineral Concession",
        "dept": "Mines & Geology",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "40",
        "event": "Industrial / IT & C incentive sanction",
        "trigger": "On establishing eligible unit",
        "service": "Sanction of Incentives (Industries); Sanction of Incentives (IT & C)",
        "dept": "Industries / IT&C",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "41",
        "event": "Firm registration / alteration / constitution change (Partnership Act)",
        "trigger": "At formation / on change",
        "service": "Firm Registration Forms I, VII, VIII; Alteration II, III, IV; Constitution Change V, VI; IGRS RF / FNC",
        "dept": "Registration",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "42",
        "event": "Society registration",
        "trigger": "On forming a society",
        "service": "Society Affidavit; IGRS Registration Firm",
        "dept": "Registration",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "43",
        "event": "New electricity connection (industry / commercial)",
        "trigger": "On establishing unit",
        "service": "CPDCL / NPDCL: New Connection for Industries",
        "dept": "DISCOMs",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "44",
        "event": "Explosives / petroleum / cinema hall licences (clubbed)",
        "trigger": "On operating specific business",
        "service": "Explosive Material Licence; NOC Petroleum; NOC Cinema Hall; Renewal of Cinema Licence; Benefit Show Permission",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "45",
        "event": "Employment / job-seeker registration",
        "trigger": "After Class 10 / 12 / Graduation",
        "service": "Handled by Employment Exchange / T-App Folio",
        "dept": "Employment",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "46",
        "event": "Professional tax registration",
        "trigger": "On joining employment / on business",
        "service": "Handled by Commercial Taxes Dept, separate portal",
        "dept": "Commercial Taxes",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "47",
        "event": "Labour welfare fund registration",
        "trigger": "On employment / establishment",
        "service": "Handled by Labour Welfare Board",
        "dept": "Labour",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "48",
        "event": "BOCW (Building & Construction Workers) registration",
        "trigger": "For construction workers",
        "service": "Handled by BOCW Board, separate portal",
        "dept": "Labour",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "49",
        "event": "Startup registration & T-Hub / T-iPass incentives",
        "trigger": "For new startups / MSMEs",
        "service": "Handled by T-iPass / T-Hub, separate portal",
        "dept": "Industries",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "50",
        "event": "Factory licence / boiler operator licence",
        "trigger": "For factories with power / 10+ workers",
        "service": "Handled by Factories & Boilers Dept, separate portal",
        "dept": "Labour",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "51",
        "event": "Contract labour licence / Trade Union registration",
        "trigger": "For contract-labour employers / unions",
        "service": "Handled by Labour Dept, separate portals",
        "dept": "Labour",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "52",
        "event": "Auto / taxi driver badge & welfare",
        "trigger": "For commercial driver",
        "service": "Handled by Transport Dept + Labour Welfare Board",
        "dept": "Transport / Labour",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "53",
        "event": "Domestic worker registration",
        "trigger": "For domestic workers",
        "service": "Not digitally delivered today",
        "dept": "Labour",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "54",
        "event": "Handloom weaver ID card & Netanna Bima (TG-specific)",
        "trigger": "For registered weavers",
        "service": "Handled by Handlooms & Textiles Dept, separate portal",
        "dept": "Handlooms & Textiles",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "55",
        "event": "Yarn subsidy / handloom marketing rebate / cluster development",
        "trigger": "For weavers annually",
        "service": "Handled by Handlooms Dept, separate portal",
        "dept": "Handlooms & Textiles",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "56",
        "event": "Toddy tapper (Kallu Geetha) licence & welfare",
        "trigger": "For toddy tappers",
        "service": "Handled by Prohibition & Excise, separate",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "57",
        "event": "PAN card apply / correction (for employment / business)",
        "trigger": "Any age; needed for salary / bank / tax",
        "service": "Income Tax: NSDL / UTIITSL portals",
        "dept": "Income Tax (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "58",
        "event": "EPF / ESI registration (employee & employer)",
        "trigger": "On formal employment",
        "service": "EPFO / ESIC: Central portals",
        "dept": "EPFO / ESIC (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "59",
        "event": "e-Shram unorganised worker registration",
        "trigger": "For informal-sector workers",
        "service": "eshram.gov.in: Central portal",
        "dept": "MoLE (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "60",
        "event": "MSME / Udyam registration",
        "trigger": "For micro / small / medium enterprises",
        "service": "udyamregistration.gov.in: Central portal",
        "dept": "MoMSME (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "61",
        "event": "GST registration",
        "trigger": "For business turnover > threshold",
        "service": "GSTN: Central portal",
        "dept": "GST Council (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "62",
        "event": "FSSAI food business licence",
        "trigger": "For food businesses",
        "service": "foscos.fssai.gov.in: Central portal",
        "dept": "FSSAI (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "D",
    "name": "Family & parenting",
    "icon": "👪",
    "tag": "Marriage, family welfare and parenting milestones.",
    "items": [
      {
        "sl": "63",
        "event": "Marriage registration (Hindu / civil)",
        "trigger": "Within 30 to 60 days of marriage",
        "service": "Handled by Marriage Registrar under Registration Dept, not a separate MeeSeva form",
        "dept": "Registration",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "64",
        "event": "Family Members Certificate (FAMC)",
        "trigger": "On death of head of family; for succession / pension",
        "service": "FAMC: Government Employees; FAMC: Social Security",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "65",
        "event": "Change of name (post marriage / by choice)",
        "trigger": "As required; publish in Gazette",
        "service": "Change of Name",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "66",
        "event": "No earning member certificate",
        "trigger": "For widow / abandoned pension eligibility",
        "service": "No Earning Member Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "67",
        "event": "Aids & appliances for disabled family member",
        "trigger": "On disability certification",
        "service": "Request for Aids & Appliances",
        "dept": "Rural Development",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "68",
        "event": "Marriage registration (Muslim / Christian / Sikh / others, clubbed)",
        "trigger": "As per personal law",
        "service": "Handled separately by respective religious registrar / Wakf Board",
        "dept": "Registration / Wakf",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "69",
        "event": "Kalyana Lakshmi / Shaadi Mubarak (SC/ST/BC/Minority clubbed)",
        "trigger": "At marriage of eligible girl",
        "service": "Handled via epass / district collectorate, not a single MeeSeva form",
        "dept": "SC/ST/BC/Minority Welfare",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "70",
        "event": "Legal heir / succession certificate",
        "trigger": "On death of family member",
        "service": "Handled by RDO / civil court, no digital single-window",
        "dept": "Revenue / Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "71",
        "event": "Adoption certificate",
        "trigger": "On adopting a child",
        "service": "Handled by CARA: Central Adoption Resource Authority",
        "dept": "Women & Child Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "72",
        "event": "Guardianship certificate",
        "trigger": "For minor's guardianship needs",
        "service": "Handled by family / civil court",
        "dept": "Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "73",
        "event": "Foster care registration",
        "trigger": "For non-institutional child care",
        "service": "Handled by ICPS: Integrated Child Protection Services",
        "dept": "Women & Child Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "74",
        "event": "Divorce decree registration",
        "trigger": "On family-court decree",
        "service": "Handled by family court, no MeeSeva route",
        "dept": "Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "75",
        "event": "Domestic violence complaint / Sakhi One Stop Centre",
        "trigger": "In case of DV / distress",
        "service": "Handled by Sakhi / She Team, separate helpline / portal",
        "dept": "Women & Child Welfare / Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "76",
        "event": "She Team registration (women safety)",
        "trigger": "On demand by women",
        "service": "Handled by Police She Team, separate app / portal",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "77",
        "event": "Missing child / person report (Track Child)",
        "trigger": "On disappearance",
        "service": "Handled by Police + Track Child national portal",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "78",
        "event": "Aarogya Lakshmi for pregnant women (nutrition)",
        "trigger": "During pregnancy & lactation",
        "service": "Handled by Women & Child Welfare / ICDS, not on MeeSeva",
        "dept": "Women & Child Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "79",
        "event": "KCR Kit for pregnant women (materials + cash)",
        "trigger": "At institutional delivery",
        "service": "Handled by Health Dept, not on MeeSeva",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "80",
        "event": "Antenatal & postnatal care registration",
        "trigger": "During pregnancy & 42 days postnatal",
        "service": "Handled by Health Dept via ASHA / ANM, not on MeeSeva",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "81",
        "event": "Family planning / sterilisation incentive",
        "trigger": "Voluntary post-childbirth",
        "service": "Handled by Health Dept",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "82",
        "event": "Widow remarriage / inter-caste marriage incentive",
        "trigger": "On qualifying event",
        "service": "Handled by Social Welfare Dept, separate",
        "dept": "Social Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "83",
        "event": "Transgender welfare & TG ID card",
        "trigger": "On self-declaration",
        "service": "Handled by TG Transgender Board, separate portal",
        "dept": "Social Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "84",
        "event": "Divyangjan (disabled) marriage assistance",
        "trigger": "On marriage of disabled person",
        "service": "Handled by Disabled Welfare, separate",
        "dept": "Women & Child Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "85",
        "event": "Working women hostel / widow home / shelter home admission (clubbed)",
        "trigger": "For eligible women",
        "service": "Handled by Women & Child Welfare Dept",
        "dept": "Women & Child Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "86",
        "event": "Beti Bachao Beti Padhao girl-child protection",
        "trigger": "For girl children broadly",
        "service": "Central WCD scheme, via state ICPS integration",
        "dept": "WCD (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "E",
    "name": "Housing & property",
    "icon": "🏠",
    "tag": "Building permissions, property tax, utilities.",
    "items": [
      {
        "sl": "87",
        "event": "New water connection (HMWS / municipal)",
        "trigger": "On new house / possession",
        "service": "HMWS: New Water Connection; CDMA / Municipality: Water Connection; WMC: New Water Connection",
        "dept": "HMWS / Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "88",
        "event": "HMWS enhancement / disconnection / name change",
        "trigger": "On change of usage / ownership",
        "service": "HMWS: Enhancement / Disconnection / Name Change",
        "dept": "HMWS",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "89",
        "event": "New electricity connection (household)",
        "trigger": "On new house / possession",
        "service": "CPDCL / EPDCL / NPDCL / SPDCL: New Connection",
        "dept": "DISCOMs",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "90",
        "event": "Electricity, name / category / load change",
        "trigger": "On change of ownership / usage",
        "service": "CPDCL / EPDCL / NPDCL / SPDCL: Name / Category / Load Change",
        "dept": "DISCOMs",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "91",
        "event": "Property tax, new assessment",
        "trigger": "On new construction / possession",
        "service": "New Property Tax Assessment: CDMA; (generic municipal)",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "92",
        "event": "Property tax, sub-division / vacancy remission",
        "trigger": "On subdividing / partial non-use",
        "service": "Sub-Division Request (property tax); Vacation Remission; Vacancy Remission",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "93",
        "event": "Property tax billing / payment",
        "trigger": "Half-yearly / annual",
        "service": "WMC: Property Tax Billing; property-tax-payment via TG portal",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "94",
        "event": "Transfer of title deed (mutation in municipal record)",
        "trigger": "On sale / gift / inheritance",
        "service": "Transfer of Title Deeds; Title Transfer (generic municipal)",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "95",
        "event": "Property registration + stamp duty",
        "trigger": "At sale of property",
        "service": "IGRS: Adjudicating Stamps (AS); IGRS: Registration Stamps (RS)",
        "dept": "Registration",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "96",
        "event": "Encumbrance certificate",
        "trigger": "Before / after purchase or loan",
        "service": "Encumbrance Certificate",
        "dept": "Registration",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "97",
        "event": "GHMC, no dues certificate",
        "trigger": "On property sale",
        "service": "GHMC: No Dues Certificate",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "98",
        "event": "New gas (LPG) connection",
        "trigger": "On new household / relocation",
        "service": "New Gas Connection",
        "dept": "Civil Supplies",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "99",
        "event": "Building permit / plan approval",
        "trigger": "On new construction / addition",
        "service": "Handled via TG-bPASS / DPMS, separate portal",
        "dept": "Municipality",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "100",
        "event": "Occupancy certificate",
        "trigger": "On completion of construction",
        "service": "Handled via TG-bPASS, separate portal",
        "dept": "Municipality",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "101",
        "event": "Layout Regularisation Scheme (LRS) / Building Regularisation Scheme (BRS)",
        "trigger": "On unauthorised layouts / structures",
        "service": "Handled by HMDA / DTCP, separate portal",
        "dept": "MA & UD",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "102",
        "event": "Rental agreement registration",
        "trigger": "On rental contract > 11 months",
        "service": "Handled by Sub-Registrar under Registration, no distinct MeeSeva form",
        "dept": "Registration",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "103",
        "event": "Distinct deed types (Gift / Will / Adoption / Partition / Release / Mortgage / Trust / Charitable Trust, clubbed)",
        "trigger": "On respective legal event",
        "service": "Handled by Sub-Registrar under Registration Dept, separate physical forms",
        "dept": "Registration",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "104",
        "event": "2BHK Dignity Housing / Indiramma Illu (TG-specific)",
        "trigger": "For BPL / eligible households",
        "service": "Handled by Housing Dept, separate portal",
        "dept": "Housing",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "105",
        "event": "Housing scheme for SC / ST / BC / Minority (clubbed)",
        "trigger": "For BPL / eligible caste household",
        "service": "Handled by respective Welfare Housing scheme",
        "dept": "SC/ST/BC/Minority Welfare / Housing",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "106",
        "event": "Sewerage connection (separately from water)",
        "trigger": "On new house / possession",
        "service": "Handled by HMWS / municipality, sometimes clubbed with water",
        "dept": "HMWS / Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "107",
        "event": "Solar rooftop / net metering approval",
        "trigger": "For rooftop solar",
        "service": "Handled by DISCOM + TS TRANSCO, separate portal",
        "dept": "Energy",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "108",
        "event": "Rainwater harvesting NOC",
        "trigger": "For new construction > threshold size",
        "service": "Handled by GHMC / municipality, separate",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "109",
        "event": "Pet dog licence (GHMC)",
        "trigger": "For pet owners in GHMC limits",
        "service": "Handled by GHMC Veterinary Wing, separate",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "110",
        "event": "Tree cutting permission on private property",
        "trigger": "Before cutting tree > threshold girth",
        "service": "Handled by Forest Dept / GHMC, separate",
        "dept": "Environment & Forests / Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "111",
        "event": "Advertising / hoarding permit",
        "trigger": "For outdoor advertising",
        "service": "Handled by GHMC / municipality Advertisement wing",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "112",
        "event": "Various municipal trade / establishment licences (meat shop / restaurant / hospital / nursing home / grocery / barber / beauty parlour / bakery / automobile workshop, clubbed)",
        "trigger": "On business establishment",
        "service": "Handled by respective municipality, many not on MeeSeva",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "113",
        "event": "Street vendor licence",
        "trigger": "For street vendors",
        "service": "Handled under Street Vendors Act by municipality, separate",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "114",
        "event": "Community hall / auto stand / market stall allotment",
        "trigger": "On demand",
        "service": "Handled by respective municipality, separate",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "115",
        "event": "Municipal grievance, solid waste / streetlight / pothole / drainage",
        "trigger": "On grievance",
        "service": "MyGHMC app / municipality grievance portal, not on MeeSeva",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "116",
        "event": "PMAY-Urban / Rural application",
        "trigger": "For BPL / EWS / LIG households",
        "service": "pmaymis.gov.in / pmayg.nic.in: Central portal (state role)",
        "dept": "MoHUA / MoRD (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "F",
    "name": "Land & revenue records",
    "icon": "🌾",
    "tag": "Pattadhar passbook, mutation, ROR, land records.",
    "items": [
      {
        "sl": "117",
        "event": "Record of Rights (ROR) / Pahani / Adangal",
        "trigger": "Any time landowner needs proof",
        "service": "ROR-1B; Current Adangal; Old Adangal",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "118",
        "event": "Pattadhar passbook (new / duplicate)",
        "trigger": "On acquiring land / loss of original",
        "service": "New Pattadhar Passbook; Duplicate Pattadhar Passbook; Mutation + Pattadhar Passbook",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "119",
        "event": "Mutation of land record",
        "trigger": "On sale / inheritance / gift of land",
        "service": "Mutation + Pattadhar Passbook",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "120",
        "event": "Adangal / Pahani correction",
        "trigger": "On error in land record",
        "service": "Adangal / Pahani Corrections",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "121",
        "event": "Sub-division of land holding",
        "trigger": "On splitting amongst heirs / for sale",
        "service": "Subdivision (of pattadhar passbook / land)",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "122",
        "event": "Land demarcation / re-survey / appeals",
        "trigger": "On boundary dispute",
        "service": "Demarcation Service; Appeals on Demarcation",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "123",
        "event": "Village map / FMB / tonch map / TSLR copies (clubbed)",
        "trigger": "For land verification / boundary",
        "service": "Village Map Copy; FMB copy; Issue of Tonch Map; Certified Copies of TSLR",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "124",
        "event": "Land conversion (agri to non-agri)",
        "trigger": "Before non-agri use of ag land",
        "service": "Land Conversion",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "125",
        "event": "Occupancy Rights Certificate (ORC) / INAM / Protected Tenant (clubbed)",
        "trigger": "For tenant / occupancy claims",
        "service": "Extract of ORC; Issue of ORC for INAM Land; Certified Copies of Protected Tenant",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "126",
        "event": "Certified copies from Dy. Tahsildar / RDO / Panchanama / ROM (clubbed)",
        "trigger": "For legal / court purposes",
        "service": "Certified Copies Issued by Dy. Tahsildar; by RDO; of Panchanama; of ROM",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "127",
        "event": "D-Form patta / house site extract",
        "trigger": "For assigned-land ownership proof",
        "service": "Extract of D-Form Patta; Extract of House Site",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "128",
        "event": "No property certificate",
        "trigger": "For welfare / housing eligibility",
        "service": "No Property Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "129",
        "event": "Possession certificate",
        "trigger": "For loan / legal use",
        "service": "Possession Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "130",
        "event": "Localization of properties",
        "trigger": "For property-tax / registration mapping",
        "service": "Localization of Properties",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "131",
        "event": "Agricultural land value certificate",
        "trigger": "For loan / registration reference",
        "service": "Agricultural Land Value Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "132",
        "event": "Permission to dig agricultural / drinking water well",
        "trigger": "Before well construction",
        "service": "Permission for Digging Well",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "133",
        "event": "Dharani portal, landowner registration & profile updates",
        "trigger": "For all landowners",
        "service": "Handled directly on Dharani, separate portal",
        "dept": "Revenue",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "134",
        "event": "Podu land regularisation (TG-specific tribal land)",
        "trigger": "For tribal cultivators of forest land",
        "service": "Handled by Tribal Welfare + Revenue + Forests, separate process",
        "dept": "Tribal Welfare / Revenue / Forests",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "135",
        "event": "Forest homestead patta for adivasi settlements",
        "trigger": "For eligible forest-dwelling communities",
        "service": "Handled under FRA + Tribal Welfare",
        "dept": "Tribal Welfare / Forests",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "136",
        "event": "Forest Rights Act (FRA) individual / community claim",
        "trigger": "For eligible forest dwellers",
        "service": "Handled by ITDA + Tribal Welfare, separate",
        "dept": "Tribal Welfare / Forests",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "137",
        "event": "Bhu-adhaar / Bhoodhaar assignment (unique land ID)",
        "trigger": "For land parcels",
        "service": "Handled on Dharani, separate",
        "dept": "Revenue",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "138",
        "event": "Nala tax (non-agricultural land tax)",
        "trigger": "For non-agri land holders",
        "service": "Handled by Revenue Dept, separate",
        "dept": "Revenue",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "139",
        "event": "Grama sabha attestation for common land",
        "trigger": "For encroachment / regularisation cases",
        "service": "Handled by Panchayat + Revenue, no MeeSeva route",
        "dept": "Panchayat Raj / Revenue",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "140",
        "event": "Water tax / farmer water user association membership",
        "trigger": "For irrigation command area farmers",
        "service": "Handled by Irrigation & CAD Dept, separate",
        "dept": "Irrigation & CAD",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "141",
        "event": "Irrigation project displaced compensation",
        "trigger": "For R&R affected families",
        "service": "Handled by Irrigation R&R cell, separate",
        "dept": "Irrigation & CAD",
        "status": "New service proposed",
        "band": "new"
      }
    ]
  },
  {
    "id": "G",
    "name": "Agriculture & allied",
    "icon": "🚜",
    "tag": "Farming, animal husbandry and fisheries support.",
    "items": [
      {
        "sl": "142",
        "event": "Crop insurance (PMFBY)",
        "trigger": "Each Kharif / Rabi season",
        "service": "Crop Insurance",
        "dept": "Agriculture",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "143",
        "event": "Subsidised seed distribution",
        "trigger": "Each cropping season",
        "service": "Subsidised Seed Distribution",
        "dept": "Agriculture",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "144",
        "event": "Farm mechanisation subsidy",
        "trigger": "For tractor / implement purchase",
        "service": "Farm Mechanization",
        "dept": "Agriculture",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "145",
        "event": "Small & marginal farmer certificate",
        "trigger": "For scheme eligibility",
        "service": "Small and Marginal Farmers Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "146",
        "event": "Agricultural income certificate",
        "trigger": "For scheme eligibility / loans",
        "service": "Agricultural Income Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "147",
        "event": "Loan eligibility card (KCC)",
        "trigger": "For crop loan under Kisan Credit Card",
        "service": "Loan Eligibility Card",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "148",
        "event": "Farmer registration & Rythu Bandhu investment support",
        "trigger": "Twice-yearly Kharif + Rabi",
        "service": "Handled on Dharani + Agriculture Dept, auto-credit",
        "dept": "Agriculture / Revenue",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "149",
        "event": "Rythu Bima (farmer life insurance) TG-specific",
        "trigger": "Auto-enrolled 18 to 59",
        "service": "Handled by Agriculture Dept + LIC",
        "dept": "Agriculture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "150",
        "event": "Rythu Vedika (farmer platform) membership",
        "trigger": "For active farmers",
        "service": "Handled by Agriculture Dept, separate",
        "dept": "Agriculture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "151",
        "event": "Soil health card",
        "trigger": "Once every 2 to 3 years per landholding",
        "service": "Handled by Agriculture Dept + soilhealth.dac.gov.in",
        "dept": "Agriculture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "152",
        "event": "PMKSY micro-irrigation subsidy (drip / sprinkler)",
        "trigger": "For irrigation upgrade",
        "service": "Handled by Horticulture / Agriculture Dept",
        "dept": "Agriculture / Horticulture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "153",
        "event": "Godown / cold storage subsidy",
        "trigger": "For storage infra",
        "service": "Handled by Agriculture / Marketing Dept",
        "dept": "Agriculture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "154",
        "event": "Custom hiring centre (CHC) membership",
        "trigger": "For farm equipment sharing",
        "service": "Handled by Agriculture Dept, separate",
        "dept": "Agriculture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "155",
        "event": "Farmer Producer Organisation (FPO) registration",
        "trigger": "For farmer collectives",
        "service": "Handled by Agri Marketing + NABARD",
        "dept": "Agriculture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "156",
        "event": "PACS (Primary Agri Cooperative Society) membership",
        "trigger": "For village-level cooperative credit",
        "service": "Handled by Cooperation Dept, separate",
        "dept": "Agriculture & Cooperation",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "157",
        "event": "Horticulture / floriculture subsidy",
        "trigger": "For horticulture farmers",
        "service": "Handled by Horticulture Dept, separate",
        "dept": "Horticulture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "158",
        "event": "Sericulture registration & subsidy",
        "trigger": "For silk rearing",
        "service": "Handled by Sericulture Dept, separate",
        "dept": "Sericulture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "159",
        "event": "Bee-keeping / apiculture subsidy",
        "trigger": "For beekeepers",
        "service": "Handled by Horticulture Dept, separate",
        "dept": "Horticulture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "160",
        "event": "Pashu Kisan Credit Card (livestock)",
        "trigger": "For livestock owners",
        "service": "Handled by AH Dept + banks, separate",
        "dept": "Animal Husbandry",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "161",
        "event": "Pashu Bima (cattle insurance)",
        "trigger": "For livestock owners",
        "service": "Handled by AH Dept + insurance, separate",
        "dept": "Animal Husbandry",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "162",
        "event": "Bharat Pashudhan cattle / animal registration",
        "trigger": "For all livestock",
        "service": "Handled on Bharat Pashudhan portal (Central)",
        "dept": "Animal Husbandry (Central)",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "163",
        "event": "Cattle vaccination",
        "trigger": "As per veterinary schedule",
        "service": "Handled by veterinary hospitals, separate",
        "dept": "Animal Husbandry",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "164",
        "event": "Veterinary hospital OP registration",
        "trigger": "For animal treatment",
        "service": "Handled by veterinary hospital directly",
        "dept": "Animal Husbandry",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "165",
        "event": "Milk producer / dairy society membership",
        "trigger": "For dairy farmers",
        "service": "Handled by TS Dairy Federation, separate",
        "dept": "Dairy Development",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "166",
        "event": "Sheep & goat distribution scheme (TG-specific, for Yadava community)",
        "trigger": "For eligible beneficiaries",
        "service": "Handled by AH Dept, separate portal",
        "dept": "Animal Husbandry",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "167",
        "event": "Poultry registration & licence",
        "trigger": "For commercial poultry",
        "service": "Handled by AH + FSSAI (Central)",
        "dept": "Animal Husbandry",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "168",
        "event": "Fisherman ID card & welfare / fishing licence",
        "trigger": "For fisher folk",
        "service": "Handled by Fisheries Dept, separate portal",
        "dept": "Fisheries",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "169",
        "event": "Prawn / aquaculture farmer registration",
        "trigger": "For inland aquaculture",
        "service": "Handled by Fisheries Dept + Coastal Aquaculture Authority",
        "dept": "Fisheries",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "170",
        "event": "PM Kisan (₹6000/year investment support)",
        "trigger": "For all eligible farmers",
        "service": "pmkisan.gov.in: Central portal",
        "dept": "Agri (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "171",
        "event": "PM Kisan Maandhan (farmer pension)",
        "trigger": "For farmers 18 to 40 enrolling for pension at 60",
        "service": "maandhan.in: Central portal",
        "dept": "Agri (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "H",
    "name": "Health & wellness",
    "icon": "❤️",
    "tag": "Registration, screening, insurance and care.",
    "items": [
      {
        "sl": "172",
        "event": "Aarogyasri health card: Employee enrolment",
        "trigger": "On joining eligible employment",
        "service": "Aarogyasri Health Card: Employee enrolment",
        "dept": "Aarogyasri",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "173",
        "event": "Aarogyasri health card: Pensioner enrolment",
        "trigger": "On retirement",
        "service": "Aarogyasri Health Card: Pensioner enrolment",
        "dept": "Aarogyasri",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "174",
        "event": "Disability certificate (SADAREM)",
        "trigger": "On disability assessment",
        "service": "SADAREM Certificate",
        "dept": "Rural Development",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "175",
        "event": "Hospital registration (allopathic private practice: G2B)",
        "trigger": "On establishing / renewing hospital",
        "service": "Allopathic Medical Care Hospital Registration",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "176",
        "event": "OP registration at government hospital",
        "trigger": "Any time patient needs consultation",
        "service": "Handled by ORS / eHospital: Central portal",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "177",
        "event": "IP admission & discharge summary",
        "trigger": "For inpatient care",
        "service": "Handled by hospital HMIS, not on MeeSeva",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "178",
        "event": "Medical certificate for job / sports / driving licence",
        "trigger": "On demand",
        "service": "Issued by government / registered doctor, no MeeSeva route",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "179",
        "event": "e-Sanjeevani teleconsultation",
        "trigger": "Any time for OPD",
        "service": "esanjeevani.mohfw.gov.in: Central portal (state role)",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "180",
        "event": "Kanti Velugu, eye screening & spectacles distribution",
        "trigger": "For all citizens under state campaign",
        "service": "State campaign, not a MeeSeva service",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "181",
        "event": "Cancer / NCD (Non-Communicable Disease) screening",
        "trigger": "For adults 30+",
        "service": "State NCD programme, not on MeeSeva",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "182",
        "event": "School health screening (RBSK)",
        "trigger": "For all school-going children",
        "service": "State RBSK programme, not on MeeSeva",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "183",
        "event": "Tuberculosis DOTS notification",
        "trigger": "For TB patients",
        "service": "Nikshay portal (Central) + state",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "184",
        "event": "HIV testing (ICTC)",
        "trigger": "Voluntary / referral",
        "service": "Handled at ICTC centres, separate",
        "dept": "Health / TSACS",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "185",
        "event": "Mental hospital / rehabilitation registration",
        "trigger": "For patients / caregivers",
        "service": "Handled by Institute of Mental Health, separate",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "186",
        "event": "Drug de-addiction centre registration",
        "trigger": "Voluntary / court referral",
        "service": "Handled by Social Justice / Health, separate",
        "dept": "Health / Social Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "187",
        "event": "Blood bank donor registration",
        "trigger": "For voluntary donors",
        "service": "Handled by TS State Blood Transfusion Council, separate",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "188",
        "event": "108 ambulance booking / usage",
        "trigger": "Emergency",
        "service": "Toll-free 108, not a MeeSeva service",
        "dept": "Health / 108",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "189",
        "event": "Chief Minister's Relief Fund, medical assistance",
        "trigger": "For BPL patient in life-threatening illness",
        "service": "Handled by CMO office, separate application",
        "dept": "GAD",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "190",
        "event": "Medical Certificate of Cause of Death (MCCD)",
        "trigger": "At hospital death",
        "service": "Issued by hospital, no MeeSeva route",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "191",
        "event": "Post-mortem report copy",
        "trigger": "For unnatural / suspicious death",
        "service": "Handled by hospital + police, no MeeSeva route",
        "dept": "Health / Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "192",
        "event": "Organ donation pledge",
        "trigger": "Voluntary",
        "service": "Handled by Jeevandan Telangana, separate portal",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "193",
        "event": "Medical negligence complaint (Medical Council)",
        "trigger": "On grievance",
        "service": "Handled by Telangana State Medical Council, separate",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "194",
        "event": "Ayushman Bharat / PM-JAY card enrolment",
        "trigger": "For SECC-eligible households",
        "service": "pmjay.gov.in: Central portal (state implementation)",
        "dept": "MoHFW (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "195",
        "event": "ABHA (Ayushman Bharat Health Account), health ID",
        "trigger": "Any age; recommended for all",
        "service": "abha.abdm.gov.in: Central portal",
        "dept": "MoHFW (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "I",
    "name": "Vehicles & transport",
    "icon": "🚗",
    "tag": "Driving licence, registration and permits.",
    "items": [
      {
        "sl": "196",
        "event": "Learner's licence (2W / 4W / commercial)",
        "trigger": "Age 16+ (2W ≤ 50cc); 18+ (all others)",
        "service": "Handled on Parivahan Sarathi",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "197",
        "event": "Permanent driving licence",
        "trigger": "30 days after learner's licence",
        "service": "Handled on Parivahan Sarathi",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "198",
        "event": "DL renewal / duplicate",
        "trigger": "Every 20 years (till age 40) then 10 years / on loss",
        "service": "Handled on Parivahan Sarathi",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "199",
        "event": "Change of address / name / additional category on DL",
        "trigger": "On event",
        "service": "Handled on Parivahan Sarathi",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "200",
        "event": "International Driving Permit",
        "trigger": "For overseas driving",
        "service": "Handled at RTO office",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "201",
        "event": "Vehicle Registration Certificate (RC), new registration",
        "trigger": "At vehicle purchase",
        "service": "Handled on Parivahan Vahan (dealer route)",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "202",
        "event": "RC transfer of ownership",
        "trigger": "On sale of used vehicle",
        "service": "Handled on Parivahan Vahan",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "203",
        "event": "RC change of address / duplicate",
        "trigger": "On event",
        "service": "Handled on Parivahan Vahan",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "204",
        "event": "Hypothecation addition / termination on RC",
        "trigger": "On vehicle loan / loan closure",
        "service": "Handled on Parivahan Vahan",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "205",
        "event": "NOC for inter-state vehicle transfer",
        "trigger": "Before shifting vehicle to another state",
        "service": "Handled on Parivahan Vahan",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "206",
        "event": "Vehicle fitness certificate (commercial)",
        "trigger": "Annually for commercial vehicles",
        "service": "Handled at RTO: Parivahan Vahan",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "207",
        "event": "Vehicle re-registration after 15 years",
        "trigger": "For older vehicles",
        "service": "Handled at RTO",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "208",
        "event": "Vehicle scrapping / deregistration",
        "trigger": "At end of vehicle life",
        "service": "Handled at Registered Vehicle Scrapping Facility",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "209",
        "event": "Pollution Under Control (PUC) certificate",
        "trigger": "Every 6 to 12 months",
        "service": "Handled at PUC centres: Parivahan integration",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "210",
        "event": "Road tax payment (new vehicle / renewal / refund)",
        "trigger": "At purchase / on event",
        "service": "Handled on Parivahan / State Transport portal",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "211",
        "event": "Green tax payment (older vehicles)",
        "trigger": "For vehicles 15+ years old",
        "service": "Handled on state Transport portal",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "212",
        "event": "Vehicle permit, passenger / goods / tourist / stage / contract carriage (clubbed)",
        "trigger": "For commercial operation",
        "service": "Handled at RTO: Parivahan Vahan",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "213",
        "event": "Conductor licence (new / renewal)",
        "trigger": "For bus conductor role",
        "service": "Handled at RTO",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "214",
        "event": "Auto / taxi driver badge (Public Service Vehicle badge)",
        "trigger": "For commercial passenger driver",
        "service": "Handled at RTO",
        "dept": "Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "215",
        "event": "Bus pass (student / senior / disabled / general): TSRTC",
        "trigger": "For regular commuters",
        "service": "Handled on TSRTC portal",
        "dept": "Transport (TSRTC)",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "216",
        "event": "Traffic e-challan payment",
        "trigger": "On traffic offence",
        "service": "Handled on echallan.parivahan.gov.in / TS Police portal",
        "dept": "Police / Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "217",
        "event": "TSRTC bus ticket booking",
        "trigger": "For long-distance travel",
        "service": "Handled on TSRTC portal / app",
        "dept": "Transport (TSRTC)",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "218",
        "event": "Vehicle theft report / MV accident FIR",
        "trigger": "On event",
        "service": "Handled at Police station / TSCOP app",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      }
    ]
  },
  {
    "id": "J",
    "name": "Citizenship & identity",
    "icon": "🪪",
    "tag": "Aadhaar, PAN, certificates and core documents.",
    "items": [
      {
        "sl": "219",
        "event": "Aadhaar: Know Your Aadhaar / Seeding",
        "trigger": "Any age; full enrolment at UIDAI centre",
        "service": "Know Your Aadhaar; Aadhaar Seeding",
        "dept": "UIDAI",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "220",
        "event": "Ration card, new",
        "trigger": "On forming new household",
        "service": "Issue of New Ration Card (Pink)",
        "dept": "Civil Supplies",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "221",
        "event": "Ration card, modifications (add / delete member; corrections; migration; transfer)",
        "trigger": "On family change / relocation",
        "service": "Multiple ration card modification services (see catalogue)",
        "dept": "Civil Supplies",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "222",
        "event": "Ration card, conversion / surrender",
        "trigger": "On eligibility change / moving out",
        "service": "Conversion White to Pink Card; Surrender of Ration Card",
        "dept": "Civil Supplies",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "223",
        "event": "Voter registration, inclusion / transposition",
        "trigger": "On turning 18 / on relocation",
        "service": "Inclusion of Name; Transposition of Name",
        "dept": "Election",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "224",
        "event": "Community / caste certificate (SC/ST/BC/OBC/EBC, clubbed)",
        "trigger": "For education, employment, welfare",
        "service": "Integrated ST / SC & BC / BC-E; OBC; EBC; ISES Integrated Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "225",
        "event": "Income certificate",
        "trigger": "For scheme eligibility / EWS reservation",
        "service": "Income Certificate (General); ISES Income Certificate; Income for Fee Reimbursement",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "226",
        "event": "Residence / domicile certificate",
        "trigger": "For local reservation / education / employment",
        "service": "Residence Certificate (General / for Passport); ISES Residence Certificate",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "227",
        "event": "Police clearance / character certificate",
        "trigger": "For employment / arms licence",
        "service": "Issuance of Certificates (Police)",
        "dept": "Police",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "228",
        "event": "Missing / lost report",
        "trigger": "On loss of person / valuables",
        "service": "Missing / Lost Report",
        "dept": "Police",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "229",
        "event": "Permission for event bandobust",
        "trigger": "Before large event / rally",
        "service": "Permission of Event Bandobust",
        "dept": "Police",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "230",
        "event": "Arms licence (new / renewal)",
        "trigger": "For eligible individual applicant",
        "service": "Issue / Renewal of Arms Licence",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "231",
        "event": "NOC: District admin / Explosive / Petroleum (clubbed)",
        "trigger": "For various purposes",
        "service": "NOC: District Admin; NOC under Explosive / Petroleum Acts",
        "dept": "District Admin / Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "232",
        "event": "F-Line petition (revenue grievance)",
        "trigger": "For unresolved revenue issue",
        "service": "F-Line Petition",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "233",
        "event": "Prajavaani grievance",
        "trigger": "Any citizen grievance",
        "service": "Prajavaani Grievance",
        "dept": "Prajavaani",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "234",
        "event": "Aadhaar full enrolment / biometric / photo update",
        "trigger": "On event or every 10 years",
        "service": "Handled at UIDAI centre, beyond current MeeSeva scope",
        "dept": "UIDAI",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "235",
        "event": "Voter EPIC download / correction / duplicate",
        "trigger": "On loss / error",
        "service": "Handled on voterportal.eci.gov.in",
        "dept": "Election",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "236",
        "event": "Passport police verification",
        "trigger": "On passport application",
        "service": "Handled by Passport Seva Kendra + local Police, no MeeSeva front-end",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "237",
        "event": "Tenant verification",
        "trigger": "On new tenant occupancy",
        "service": "Handled by local Police, no MeeSeva front-end (TS COP app has it)",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "238",
        "event": "Domestic help verification",
        "trigger": "On employing domestic worker",
        "service": "Handled by local Police, no MeeSeva front-end",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "239",
        "event": "Foreigner registration (FRRO)",
        "trigger": "For foreign national stays > 180 days",
        "service": "Handled by FRRO: Central portal",
        "dept": "Home (Central)",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "240",
        "event": "Loudspeaker / procession / rally permission",
        "trigger": "Before event",
        "service": "Handled by local Police, no MeeSeva front-end",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "241",
        "event": "Copy of FIR / Untraced report / Lost article report (clubbed)",
        "trigger": "For legal / insurance purposes",
        "service": "Handled by Police station: TSCOP app partly",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "242",
        "event": "Cybercrime complaint",
        "trigger": "On cybercrime incident",
        "service": "Handled on cybercrime.gov.in: Central + state helpline 1930",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "243",
        "event": "Private security agency licence & verification",
        "trigger": "For security agencies (G2B)",
        "service": "Handled by Home Dept, separate",
        "dept": "Home",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "244",
        "event": "Ex-servicemen / widows of ex-servicemen ID cards",
        "trigger": "For veterans and dependents",
        "service": "Handled by TS Sainik Welfare Board, separate",
        "dept": "GAD / Sainik Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "245",
        "event": "Sports certificate authentication",
        "trigger": "For admissions with sports quota",
        "service": "Handled by SAAP, separate",
        "dept": "Sports & Youth Services",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "246",
        "event": "Freedom fighter certificate / pension",
        "trigger": "For freedom fighters / dependents",
        "service": "Handled by GAD, separate",
        "dept": "GAD",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "247",
        "event": "PAN card apply / correction",
        "trigger": "Any age; needed for salary / bank / tax",
        "service": "Income Tax: NSDL / UTIITSL portals",
        "dept": "Income Tax (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "248",
        "event": "Passport application / renewal",
        "trigger": "For international travel",
        "service": "passportindia.gov.in: Central portal (state police does verification)",
        "dept": "MEA (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "249",
        "event": "OCI / PIO card holder services",
        "trigger": "For overseas Indian citizens",
        "service": "ociservices.gov.in: Central portal",
        "dept": "MEA (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "K",
    "name": "Welfare & social security",
    "icon": "🤝",
    "tag": "Pensions, ration and social protection.",
    "items": [
      {
        "sl": "250",
        "event": "National Family Benefit Scheme (NFBS)",
        "trigger": "On death of primary earner in BPL family",
        "service": "National Family Benefit Scheme (NFBS)",
        "dept": "District Collectorate",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "251",
        "event": "Apathbandu emergency welfare",
        "trigger": "In family emergency",
        "service": "Apathbandu",
        "dept": "District Admin",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "252",
        "event": "Aasara pension (old age / widow / disability / single women / weaver / toddy tapper / handloom, clubbed)",
        "trigger": "On age / category eligibility",
        "service": "Handled by Rural Dev / Panchayat Raj, separate portal & MeeSeva Kendram operational route",
        "dept": "Rural Dev / Panchayat Raj",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "253",
        "event": "Kalyana Lakshmi / Shaadi Mubarak (SC/ST/BC/Minority, clubbed)",
        "trigger": "At marriage of eligible girl",
        "service": "Handled via epass / district collectorate",
        "dept": "SC/ST/BC/Minority Welfare",
        "status": "Partially available",
        "band": "partial"
      },
      {
        "sl": "254",
        "event": "Bathukamma sarees distribution",
        "trigger": "Annually during Bathukamma festival",
        "service": "Handled by Handlooms & Textiles Dept, auto-distribution",
        "dept": "Handlooms & Textiles",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "255",
        "event": "Ramzan / Christmas gift kits",
        "trigger": "Annually before festivals",
        "service": "Handled by Minorities Welfare Dept, separate",
        "dept": "Minorities Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "256",
        "event": "Chief Minister's Welfare Fund",
        "trigger": "For distress cases",
        "service": "Handled by CMO, separate application",
        "dept": "GAD",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "257",
        "event": "Cyclone / flood / fire / house-collapse relief compensation (clubbed)",
        "trigger": "On natural / accidental calamity",
        "service": "Handled by Revenue Disaster Management, separate",
        "dept": "Revenue (DM)",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "258",
        "event": "Farmer suicide family compensation",
        "trigger": "On confirmed case",
        "service": "Handled by Revenue + Agriculture, separate",
        "dept": "Revenue / Agriculture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "259",
        "event": "MGNREGS job card + work request + wage grievance",
        "trigger": "For rural households seeking work",
        "service": "Handled by Rural Dev: MGNREGA portal",
        "dept": "Rural Development",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "260",
        "event": "Labour smart card (unorganised workers)",
        "trigger": "For unorganised labour",
        "service": "Handled by Labour Welfare, separate",
        "dept": "Labour",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "261",
        "event": "SHG (Self Help Group) / Streenidhi loan",
        "trigger": "For SHG members",
        "service": "Handled by SERP / Streenidhi, separate portal",
        "dept": "Rural Development",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "262",
        "event": "BC federation / SC / ST self-employment loan (clubbed)",
        "trigger": "For eligible entrepreneurs",
        "service": "Handled by respective Welfare Federation",
        "dept": "SC/ST/BC/Minority Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "263",
        "event": "Sub-caste-specific occupation welfare (Nayee Brahmana / Rajaka / Vaddera / etc., clubbed)",
        "trigger": "For eligible sub-caste artisans",
        "service": "Handled by BC Welfare federations, separate",
        "dept": "BC Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "264",
        "event": "Netanna Bima (weaver welfare & insurance)",
        "trigger": "For registered weavers",
        "service": "Handled by Handlooms & Textiles Dept",
        "dept": "Handlooms & Textiles",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "265",
        "event": "Toddy tapper (Kallu Geetha) welfare & accident insurance",
        "trigger": "For registered toddy tappers",
        "service": "Handled by Prohibition & Excise Dept",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "266",
        "event": "Old age home / widow home / shelter home admission",
        "trigger": "For eligible dependents",
        "service": "Handled by Women & Child Welfare, separate",
        "dept": "Women & Child Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "267",
        "event": "PM-SYM unorganised worker pension",
        "trigger": "For unorganised workers 18 to 40",
        "service": "maandhan.in: Central portal",
        "dept": "MoLE (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "268",
        "event": "Atal Pension Yojana",
        "trigger": "For all citizens 18 to 40",
        "service": "Bank-branch enrolment: Central scheme",
        "dept": "PFRDA (Central)",
        "status": "Central Govt. service",
        "band": "central"
      },
      {
        "sl": "269",
        "event": "Ujjwala Yojana LPG connection",
        "trigger": "For BPL households",
        "service": "pmuy.gov.in: Central portal via LPG distributor",
        "dept": "MoPNG (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "L",
    "name": "Excise & toddy",
    "icon": "🍶",
    "tag": "Liquor, toddy and excise licences.",
    "items": [
      {
        "sl": "270",
        "event": "Liquor retail licence (bar & restaurant / A4 shop)",
        "trigger": "For eligible retail business",
        "service": "Handled by Prohibition & Excise, separate portal",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "271",
        "event": "Liquor wholesale licence",
        "trigger": "For wholesale distributor",
        "service": "Handled by Prohibition & Excise + TSBCL",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "272",
        "event": "Liquor licence, hotel / club / event bar (clubbed)",
        "trigger": "For specific establishment / event",
        "service": "Handled by Prohibition & Excise",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "273",
        "event": "Bar / retail licence renewal",
        "trigger": "Annual",
        "service": "Handled by Prohibition & Excise, separate",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "274",
        "event": "Excise duty payment",
        "trigger": "Periodic for licence holders",
        "service": "Handled by Prohibition & Excise, separate",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "275",
        "event": "Toddy tapper (Kallu Geetha) licence",
        "trigger": "For registered toddy tappers",
        "service": "Handled by Prohibition & Excise",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "276",
        "event": "Toddy shop licence / neera / country liquor licence (clubbed)",
        "trigger": "For local sale",
        "service": "Handled by Prohibition & Excise",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "277",
        "event": "Illicit distillation / adulteration complaint",
        "trigger": "On grievance",
        "service": "Handled by Prohibition & Excise Enforcement",
        "dept": "Prohibition & Excise",
        "status": "New service proposed",
        "band": "new"
      }
    ]
  },
  {
    "id": "M",
    "name": "Tourism, culture & sports",
    "icon": "🎭",
    "tag": "Pilgrimage, culture, leisure and sports.",
    "items": [
      {
        "sl": "278",
        "event": "Temple seva ticket booking (Sri Durga Malleswara / Sri Lakshmi Narasimha / Sri Venkateswara, clubbed)",
        "trigger": "As per devotee calendar",
        "service": "Sri Durga Malleswara / Sri Lakshmi Narasimha / Sri Venkateswara Swamy Seva Ticket Booking",
        "dept": "Endowment",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "279",
        "event": "TSTDC package tour / Haritha resort booking (clubbed)",
        "trigger": "As per travel plan",
        "service": "Handled on TSTDC portal",
        "dept": "Tourism",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "280",
        "event": "Sammakka-Saralamma jatara pilgrim registration (TG-specific, biennial mega event)",
        "trigger": "Biennial jatara (biennial cycle)",
        "service": "Handled by Endowments + Tribal Welfare + Revenue, separate",
        "dept": "Endowments / Tribal Welfare",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "281",
        "event": "Other major jataras / temple events (Medaram, Yadadri, Vemulawada, Bhadrachalam, clubbed)",
        "trigger": "As per event calendar",
        "service": "Handled by Endowments Dept + temple websites",
        "dept": "Endowments",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "282",
        "event": "Adventure / trekking permit (protected areas)",
        "trigger": "For eco-tourism trips",
        "service": "Handled by Forest / Tourism Dept, separate",
        "dept": "Tourism / Forests",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "283",
        "event": "Filming / photography permit at heritage sites",
        "trigger": "For commercial shoot",
        "service": "Handled by Archaeology / Cinematography / Tourism",
        "dept": "Archaeology / Tourism",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "284",
        "event": "Tourist guide / homestay licence",
        "trigger": "For tourism businesses",
        "service": "Handled by Tourism Dept, separate",
        "dept": "Tourism",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "285",
        "event": "Boating permit (Hussain Sagar / Osman Sagar / Nagarjuna Sagar, clubbed)",
        "trigger": "For recreational boating",
        "service": "Handled by TSTDC / respective operator",
        "dept": "Tourism",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "286",
        "event": "Nehru Zoological Park entry ticket",
        "trigger": "As visitor",
        "service": "Handled on Nehru Zoological Park online booking, separate",
        "dept": "Zoo / Forest",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "287",
        "event": "Museum entry (State / Salar Jung / HEH Nizam's, clubbed)",
        "trigger": "As visitor",
        "service": "Handled by respective museum, separate",
        "dept": "Archaeology / Museums",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "288",
        "event": "Monuments entry (Golconda / Charminar / Qutub Shahi / Warangal Fort, clubbed)",
        "trigger": "As visitor",
        "service": "Handled by ASI / TG Archaeology, separate",
        "dept": "Archaeology",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "289",
        "event": "State Central Library membership / book borrowing",
        "trigger": "For reader",
        "service": "Handled by TS Public Libraries, separate",
        "dept": "Higher Education / Libraries",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "290",
        "event": "Cultural fellowship / artist welfare grant",
        "trigger": "For registered artists",
        "service": "Handled by Bhasha Sanskritika Shakha, separate",
        "dept": "Culture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "291",
        "event": "Bathukamma / Boddemma / other cultural events registration",
        "trigger": "Annually during festivals",
        "service": "Handled by Culture / Bhasha Shakha, separate",
        "dept": "Culture",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "292",
        "event": "Sports certificate authentication (for admissions / reservation)",
        "trigger": "For sports quota beneficiaries",
        "service": "Handled by SAAP, separate",
        "dept": "Sports & Youth Services",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "293",
        "event": "Sports scholarship (SAAP)",
        "trigger": "For meritorious sportspersons",
        "service": "Handled by SAAP, separate",
        "dept": "Sports & Youth Services",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "294",
        "event": "Sports facility / stadium / playground / community sports club booking (clubbed)",
        "trigger": "As per user requirement",
        "service": "Handled by SAAP / municipal",
        "dept": "Sports & Youth Services / Municipality",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "295",
        "event": "NSS / NCC enrolment",
        "trigger": "For college / school students",
        "service": "Handled by respective NSS / NCC unit",
        "dept": "Higher Ed / School Ed",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "296",
        "event": "State sports awards nomination",
        "trigger": "Annual",
        "service": "Handled by SAAP, separate",
        "dept": "Sports & Youth Services",
        "status": "New service proposed",
        "band": "new"
      }
    ]
  },
  {
    "id": "N",
    "name": "Grievance & legal",
    "icon": "⚖️",
    "tag": "Complaints, legal aid and consumer redressal.",
    "items": [
      {
        "sl": "297",
        "event": "Prajavaani grievance (general)",
        "trigger": "Any citizen grievance",
        "service": "Prajavaani Grievance",
        "dept": "Prajavaani (GAD)",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "298",
        "event": "F-Line petition (revenue-specific)",
        "trigger": "For revenue-related grievance",
        "service": "F-Line Petition",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "299",
        "event": "Consumer Forum complaint / appeal (District / State)",
        "trigger": "On defective goods / services",
        "service": "Handled by TS Consumer Commission, edaakhil portal",
        "dept": "Consumer Affairs / Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "300",
        "event": "Legal aid application (Lok Adalat / Legal Services Authority)",
        "trigger": "For BPL / eligible litigant",
        "service": "Handled by TS Legal Services Authority",
        "dept": "Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "301",
        "event": "e-Court case status / petition filing",
        "trigger": "For litigants",
        "service": "Handled on ecourts.gov.in: Central portal",
        "dept": "Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "302",
        "event": "Cheque bounce complaint (Sec 138 NI Act)",
        "trigger": "On cheque dishonour",
        "service": "Handled by magistrate court, no direct portal",
        "dept": "Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "303",
        "event": "RTI application",
        "trigger": "For any citizen seeking information",
        "service": "Handled by respective PIO, some on rtionline.telangana.gov.in",
        "dept": "GAD",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "304",
        "event": "Lokayukta complaint",
        "trigger": "Against public servants",
        "service": "Handled by Lokayukta Telangana, separate",
        "dept": "Lokayukta",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "305",
        "event": "Human Rights Commission complaint",
        "trigger": "On HR violation",
        "service": "Handled by TS Human Rights Commission, separate",
        "dept": "Human Rights Commission",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "306",
        "event": "Cybercrime complaint (helpline 1930 + portal)",
        "trigger": "On cybercrime incident",
        "service": "Handled on cybercrime.gov.in + TS Police",
        "dept": "Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "307",
        "event": "Weights & Measures / Legal Metrology complaint",
        "trigger": "On weighing / measurement fraud",
        "service": "Handled by Legal Metrology Dept, separate",
        "dept": "Consumer Affairs",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "308",
        "event": "Traffic offence hearing / e-challan grievance",
        "trigger": "On disputed challan",
        "service": "Handled on echallan portal / TS Police",
        "dept": "Police / Transport",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "309",
        "event": "CPGRAMS (Centralised Public Grievance Redress)",
        "trigger": "For grievance against central departments",
        "service": "pgportal.gov.in: Central portal",
        "dept": "DARPG (Central)",
        "status": "Central Govt. service",
        "band": "central"
      }
    ]
  },
  {
    "id": "O",
    "name": "End of life & legacy",
    "icon": "🕊️",
    "tag": "Death registration, succession and legacy matters.",
    "items": [
      {
        "sl": "310",
        "event": "Death registration",
        "trigger": "Within 21 days of death (statutory)",
        "service": "GHMC: Death Certificate; CDMA: Death Certificate; Late Death Registration",
        "dept": "Municipality / Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "311",
        "event": "Correction in death record",
        "trigger": "As and when error found",
        "service": "GHMC: Correction in Birth or Death Certificate; CDMA: Death Corrections",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "312",
        "event": "Non-availability certificate (death)",
        "trigger": "When death not registered originally",
        "service": "GHMC / CDMA: Non-Availability Certificate (Death)",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "313",
        "event": "Family Members Certificate (FAMC) for succession",
        "trigger": "On death of head of family",
        "service": "FAMC: Government Employees; FAMC: Social Security",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "314",
        "event": "Mutation of land record on death",
        "trigger": "For inherited land",
        "service": "Mutation + Pattadhar Passbook",
        "dept": "Revenue",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "315",
        "event": "Transfer of title deed (property) on death",
        "trigger": "For inherited urban property",
        "service": "Transfer of Title Deeds",
        "dept": "Municipality",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "316",
        "event": "Temple seva ticket booking (bereavement rituals)",
        "trigger": "Any time; culturally significant post-death",
        "service": "Sri Durga Malleswara / Sri Lakshmi Narasimha / Sri Venkateswara Swamy Seva Ticket Booking",
        "dept": "Endowment",
        "status": "Available on MeeSeva",
        "band": "available"
      },
      {
        "sl": "317",
        "event": "Legal heir / succession certificate",
        "trigger": "For asset transfer post death",
        "service": "Handled by RDO / civil court, separate",
        "dept": "Revenue / Judiciary",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "318",
        "event": "Medical Certificate of Cause of Death (MCCD)",
        "trigger": "For hospital deaths",
        "service": "Handled by hospital, no MeeSeva route",
        "dept": "Health",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "319",
        "event": "Post-mortem report copy",
        "trigger": "For unnatural / suspicious death",
        "service": "Handled by hospital + police, no MeeSeva route",
        "dept": "Health / Police",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "320",
        "event": "Death registration when death occurred outside TG / abroad",
        "trigger": "For non-resident death",
        "service": "Handled by Registrar of Births & Deaths + Foreign Office",
        "dept": "Municipality / MEA",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "321",
        "event": "GPF / PF / gratuity nomination update",
        "trigger": "On retirement / change of nominee",
        "service": "Handled by employer + EPFO / GPF portal",
        "dept": "Finance / EPFO",
        "status": "New service proposed",
        "band": "new"
      },
      {
        "sl": "322",
        "event": "Cremation / burial ground allotment (municipal)",
        "trigger": "At death",
        "service": "Handled by municipality directly, no MeeSeva route",
        "dept": "Municipality",
        "status": "New service proposed",
        "band": "new"
      }
    ]
  }
]

/**
 * Serial numbers of the services the department has confirmed are actually
 * live. `sl` runs 1..322 across the whole catalogue, so it is unique and stable
 * to key on, unlike the display text.
 *
 * Everything not listed here is shown as coming soon, whatever the extracted
 * source data said, so this set is the single place to update as services go
 * live.
 */
export const LIVE_SL: ReadonlySet<string> = new Set([
  '2', // Child name inclusion in birth register
  '3', // Correction in birth record
  '4', // Non-availability certificate (birth)
  '14', // EBC / income certificate for scholarship
  '15', // Community / caste certificate for education
  '18', // Duplicate marks memo (SSC / Intermediate)
  '41', // Firm registration / alteration / constitution change
  '42', // Society registration
  '44', // Explosives / petroleum / cinema hall licences
  '63', // Marriage registration (Hindu / civil)
  '66', // No earning member certificate
  '93', // Property tax billing / payment
  '220', // Ration card, new (Food Security Card)
  '224', // Community / caste certificate
  '225', // Income certificate (incl. fee reimbursement)
  '226', // Residence / domicile certificate
  '250', // National Family Benefit Scheme (NFBS)
  '278', // Temple seva ticket booking
  '311', // Correction in death record
  '312', // Non-availability certificate (death)
  '313', // Family Members Certificate (FAMC) for succession
])

/* Collapse the extracted four-way status into the two states the portal now
   shows. Done once at module load so every view agrees. */
for (const category of CATALOGUE) {
  for (const item of category.items) {
    const live = LIVE_SL.has(item.sl)
    item.band = live ? 'available' : 'soon'
    item.status = live ? 'Live on MeeSeva' : 'Coming soon'
  }
}

const allItems = CATALOGUE.flatMap((c) => c.items)

export const STATS = {
  total: allItems.length,
  avail: allItems.filter((i) => i.band === 'available').length,
  soon: allItems.filter((i) => i.band === 'soon').length,
}

export function bandCount(c: Category, b: Band) {
  return c.items.filter((i) => i.band === b).length
}

/** A service the citizen can actually apply for today. */
export function isLive(i: Service) {
  return i.band === 'available'
}
