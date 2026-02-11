// Mock Jira Issues for ITAR Authorization Requests
// DEMO ONLY - MOCK DATA - NOT FOR OPERATIONAL USE

const jiraIssues = [
  {
    id: "jira-001",
    key: "ITAR-2024-0147",
    summary: "Export authorization request - Aerospace guidance components to Norway",
    description: "Business Development has secured a contract with Nordic Aerospace Partners for guidance electronics assemblies. Need export authorization for physical shipment of 12 units over 24 months. Customer is Tier 1 contractor to Norwegian MoD. Prior relationship established under DSP-5-2022-00089 (expired).",
    createdAt: "2024-01-15T09:23:00Z",
    updatedAt: "2024-01-18T14:30:00Z",
    status: "New",
    reporter: "James Morrison",
    assignee: null,
    customFields: {
      requestType: "PHYSICAL",
      targetAuth: "DSP5",
      neededBy: "2024-03-15",
      urgency: "HIGH",
      destinationCountries: ["Norway"],
      endUserOrg: "Nordic Aerospace Partners AS",
      consigneeOrg: "Oslo Aerospace Logistics",
      intermediaries: [],
      itemRefs: [
        { partNumber: "GE-4500-A1", descriptionGeneric: "Guidance electronics enclosure, sealed" },
        { partNumber: "GE-4500-A2", descriptionGeneric: "Navigation interface module" }
      ],
      valueEstimateUsd: 4250000,
      links: [
        { label: "Contract Brief", urlPlaceholder: "https://internal.example/contracts/NC-2024-0147" },
        { label: "Customer Profile", urlPlaceholder: "https://internal.example/customers/nordic-aerospace" }
      ]
    },
    comments: [
      { author: "James Morrison", timestamp: "2024-01-15T09:25:00Z", bodySanitized: "Attached preliminary contract terms. Customer needs delivery to begin by Q2." },
      { author: "Sarah Chen", timestamp: "2024-01-16T11:00:00Z", bodySanitized: "Reviewed - this falls under USML Cat XI. Will need end-user certificate and DSP-83 for any tech data." },
      { author: "James Morrison", timestamp: "2024-01-17T08:45:00Z", bodySanitized: "Working with customer to obtain EUC. Expected by end of week." }
    ]
  },
  {
    id: "jira-002",
    key: "ITAR-2024-0152",
    summary: "Technical data transfer request - Fire control specs to UK partner",
    description: "Engineering needs to share technical data package with UK Defence Electronics for collaborative development under existing TAA framework. Data includes interface specifications and integration procedures. No hardware involved.",
    createdAt: "2024-01-18T14:12:00Z",
    updatedAt: "2024-01-19T10:00:00Z",
    status: "New",
    reporter: "Michael Torres",
    assignee: null,
    customFields: {
      requestType: "TECH_DATA",
      targetAuth: "DSP73",
      neededBy: "2024-02-28",
      urgency: "NORMAL",
      destinationCountries: ["United Kingdom"],
      endUserOrg: "UK Defence Electronics Ltd.",
      consigneeOrg: null,
      intermediaries: [],
      itemRefs: [
        { partNumber: "TDP-FC-200", descriptionGeneric: "Fire control interface specification package" },
        { partNumber: "TDP-FC-201", descriptionGeneric: "System integration procedures document" }
      ],
      valueEstimateUsd: 850000,
      links: [
        { label: "TAA Reference", urlPlaceholder: "https://internal.example/agreements/TAA-2023-0045" },
        { label: "Data Package Manifest", urlPlaceholder: "https://internal.example/tdp/FC-200-manifest" }
      ]
    },
    comments: [
      { author: "Michael Torres", timestamp: "2024-01-18T14:15:00Z", bodySanitized: "This supports the Phase 2 collaboration under existing TAA. Need DSP-73 for the specific data transfer." },
      { author: "Patricia Wong", timestamp: "2024-01-19T09:30:00Z", bodySanitized: "Confirmed TAA is in good standing. Will prepare DSP-73 application." }
    ]
  },
  {
    id: "jira-003",
    key: "ITAR-2024-0158",
    summary: "Mixed authorization - Defense services + hardware to Australia",
    description: "Horizon Avionics program requires both physical export of avionics integration kits AND on-site technical assistance in Melbourne. Customer is Australian Defence Industries, ultimate end-user is RAAF. Covered under existing MLA but need to verify scope.",
    createdAt: "2024-01-20T08:00:00Z",
    updatedAt: "2024-01-22T16:45:00Z",
    status: "In Triage",
    reporter: "Jennifer Walsh",
    assignee: "Linda Chen",
    customFields: {
      requestType: "MIXED",
      targetAuth: "UNKNOWN",
      neededBy: "2024-04-01",
      urgency: "HIGH",
      destinationCountries: ["Australia"],
      endUserOrg: "Royal Australian Air Force",
      consigneeOrg: "Australian Defence Industries",
      intermediaries: ["Pacific Aerospace Logistics Pty Ltd"],
      itemRefs: [
        { partNumber: "AIK-800-C", descriptionGeneric: "Avionics integration kit, complete" },
        { partNumber: "AIK-800-S", descriptionGeneric: "Spare components package" },
        { partNumber: "SVC-INSTALL", descriptionGeneric: "On-site installation and calibration services" }
      ],
      valueEstimateUsd: 8500000,
      links: [
        { label: "MLA Reference", urlPlaceholder: "https://internal.example/agreements/MLA-2023-00034" },
        { label: "Program Overview", urlPlaceholder: "https://internal.example/programs/southern-cross" }
      ]
    },
    comments: [
      { author: "Jennifer Walsh", timestamp: "2024-01-20T08:05:00Z", bodySanitized: "Need determination on whether this falls within existing MLA scope or requires separate DSP-5." },
      { author: "Linda Chen", timestamp: "2024-01-21T11:30:00Z", bodySanitized: "Reviewing MLA scope document. The defense services component may need separate authorization." },
      { author: "Marcus Reynolds", timestamp: "2024-01-22T16:00:00Z", bodySanitized: "Confirmed: hardware within MLA scope, but defense services require TAA addendum. Moving to draft preparation." }
    ]
  },
  {
    id: "jira-004",
    key: "ITAR-2024-0163",
    summary: "Urgent: Re-export authorization - Navigation units Germany to Poland",
    description: "Our German partner Aerotech GmbH needs to re-export 4 navigation units to their Polish subcontractor for final assembly. Original export was under DSP-5-2023-00201. Need re-export authorization ASAP - production schedule at risk.",
    createdAt: "2024-01-22T07:15:00Z",
    updatedAt: "2024-01-22T18:00:00Z",
    status: "New",
    reporter: "Klaus Weber",
    assignee: null,
    customFields: {
      requestType: "PHYSICAL",
      targetAuth: "DSP5",
      neededBy: "2024-02-05",
      urgency: "HIGH",
      destinationCountries: ["Germany", "Poland"],
      endUserOrg: "Polish Aerospace Manufacturing SA",
      consigneeOrg: "Aerotech GmbH",
      intermediaries: ["Aerotech GmbH"],
      itemRefs: [
        { partNumber: "NAV-2200-EU", descriptionGeneric: "Navigation unit, export configuration" }
      ],
      valueEstimateUsd: 1200000,
      links: [
        { label: "Original License", urlPlaceholder: "https://internal.example/licenses/DSP-5-2023-00201" },
        { label: "Aerotech Agreement", urlPlaceholder: "https://internal.example/partners/aerotech-gmbh" }
      ]
    },
    comments: [
      { author: "Klaus Weber", timestamp: "2024-01-22T07:20:00Z", bodySanitized: "This is time-critical. Polish facility ready to receive but waiting on authorization." },
      { author: "Robert Mills", timestamp: "2024-01-22T09:00:00Z", bodySanitized: "Checking original DSP-5 proviso conditions for re-export to NATO allies." }
    ]
  },
  {
    id: "jira-005",
    key: "ITAR-2024-0168",
    summary: "TAA renewal - Joint development program with Japan",
    description: "Current TAA for Project Rising Sun expires in 90 days. Need to initiate renewal process. Program scope expanding to include additional technical data categories. Japanese partner is Mitsuboshi Heavy Industries.",
    createdAt: "2024-01-23T10:30:00Z",
    updatedAt: "2024-01-23T10:30:00Z",
    status: "New",
    reporter: "David Tanaka",
    assignee: null,
    customFields: {
      requestType: "TECH_DATA",
      targetAuth: "TAA",
      neededBy: "2024-04-15",
      urgency: "NORMAL",
      destinationCountries: ["Japan"],
      endUserOrg: "Mitsuboshi Heavy Industries",
      consigneeOrg: null,
      intermediaries: [],
      itemRefs: [
        { partNumber: "TDP-RS-100", descriptionGeneric: "Propulsion system technical data" },
        { partNumber: "TDP-RS-101", descriptionGeneric: "Guidance integration specifications" },
        { partNumber: "TDP-RS-102", descriptionGeneric: "Test and evaluation procedures" }
      ],
      valueEstimateUsd: 3200000,
      links: [
        { label: "Current TAA", urlPlaceholder: "https://internal.example/agreements/TAA-2021-0089" },
        { label: "Scope Amendment Request", urlPlaceholder: "https://internal.example/requests/TAA-2021-0089-AMD1" }
      ]
    },
    comments: [
      { author: "David Tanaka", timestamp: "2024-01-23T10:35:00Z", bodySanitized: "Attached proposed scope expansion document. Customer has agreed to terms pending DDTC approval." }
    ]
  },
  {
    id: "jira-006",
    key: "ITAR-2024-0171",
    summary: "Defense services authorization - Training program in Saudi Arabia",
    description: "Contract awarded for pilot training program at King Fahd Air Base. Requires authorization for US personnel to provide hands-on training with defense articles. 6-month program with 4 instructors rotating.",
    createdAt: "2024-01-24T08:00:00Z",
    updatedAt: "2024-01-25T14:20:00Z",
    status: "Info Needed",
    reporter: "Ahmed Al-Rashid",
    assignee: "Sarah Chen",
    customFields: {
      requestType: "DEFENSE_SERVICE",
      targetAuth: "TAA",
      neededBy: "2024-05-01",
      urgency: "NORMAL",
      destinationCountries: ["Saudi Arabia"],
      endUserOrg: "Royal Saudi Air Force",
      consigneeOrg: null,
      intermediaries: ["Saudi Aerospace Services LLC"],
      itemRefs: [
        { partNumber: "SVC-TRAIN-ADV", descriptionGeneric: "Advanced pilot training program" },
        { partNumber: "SVC-TRAIN-MTN", descriptionGeneric: "Maintenance technician certification" }
      ],
      valueEstimateUsd: 12000000,
      links: [
        { label: "Contract Award", urlPlaceholder: "https://internal.example/contracts/SA-2024-0023" },
        { label: "Personnel List", urlPlaceholder: "https://internal.example/hr/training-team-sa" }
      ]
    },
    comments: [
      { author: "Ahmed Al-Rashid", timestamp: "2024-01-24T08:10:00Z", bodySanitized: "Contract is firm-fixed-price. Customer expecting program start no later than May." },
      { author: "Sarah Chen", timestamp: "2024-01-25T14:15:00Z", bodySanitized: "Need additional information: (1) Specific training curriculum outline, (2) List of defense articles to be used in training, (3) Saudi end-user statement." }
    ]
  },
  {
    id: "jira-007",
    key: "ITAR-2024-0175",
    summary: "Temporary import - Test equipment from Canada for calibration",
    description: "Need to temporarily import targeting system test equipment from Canadian partner for calibration at our Phoenix facility. Equipment will be returned within 60 days. Low value, routine process.",
    createdAt: "2024-01-25T11:45:00Z",
    updatedAt: "2024-01-25T11:45:00Z",
    status: "New",
    reporter: "Marc Tremblay",
    assignee: null,
    customFields: {
      requestType: "PHYSICAL",
      targetAuth: "DSP73",
      neededBy: "2024-02-15",
      urgency: "NORMAL",
      destinationCountries: ["Canada"],
      endUserOrg: "Apex Defense Systems, Inc.",
      consigneeOrg: "Northern Optics Ltd.",
      intermediaries: [],
      itemRefs: [
        { partNumber: "TST-CAL-500", descriptionGeneric: "Targeting calibration test set" }
      ],
      valueEstimateUsd: 85000,
      links: [
        { label: "Prior Import Record", urlPlaceholder: "https://internal.example/imports/TI-2023-0445" }
      ]
    },
    comments: [
      { author: "Marc Tremblay", timestamp: "2024-01-25T11:50:00Z", bodySanitized: "This is the same equipment we imported last year. Calibration certificate expires Feb 28." }
    ]
  },
  {
    id: "jira-008",
    key: "ITAR-2024-0179",
    summary: "MLA scope expansion - Add new end-user in Australia",
    description: "Need to add Queensland Defence Manufacturing as an authorized end-user under existing MLA-2023-00034. They will receive subassemblies from Australian Defence Industries for local integration.",
    createdAt: "2024-01-26T09:00:00Z",
    updatedAt: "2024-01-27T16:30:00Z",
    status: "Drafting",
    reporter: "Jennifer Walsh",
    assignee: "Linda Chen",
    customFields: {
      requestType: "PHYSICAL",
      targetAuth: "MLA",
      neededBy: "2024-03-20",
      urgency: "NORMAL",
      destinationCountries: ["Australia"],
      endUserOrg: "Queensland Defence Manufacturing",
      consigneeOrg: "Australian Defence Industries",
      intermediaries: ["Australian Defence Industries"],
      itemRefs: [
        { partNumber: "AIK-800-SUB", descriptionGeneric: "Avionics subassembly package" }
      ],
      valueEstimateUsd: 2100000,
      links: [
        { label: "MLA Reference", urlPlaceholder: "https://internal.example/agreements/MLA-2023-00034" },
        { label: "QDM Profile", urlPlaceholder: "https://internal.example/customers/qdm-australia" }
      ]
    },
    comments: [
      { author: "Jennifer Walsh", timestamp: "2024-01-26T09:05:00Z", bodySanitized: "QDM has been vetted and approved by Australian government. Need to file MLA amendment." },
      { author: "Linda Chen", timestamp: "2024-01-27T16:25:00Z", bodySanitized: "Draft amendment prepared. Ready for EO review before submission." }
    ]
  },
  {
    id: "jira-009",
    key: "ITAR-2024-0183",
    summary: "New DSP-5 application - Radar components to Israel",
    description: "New opportunity with Israeli Aerospace Industries for phased array radar components. First-time customer relationship. Need full DSP-5 with comprehensive end-user documentation.",
    createdAt: "2024-01-27T14:00:00Z",
    updatedAt: "2024-01-28T10:15:00Z",
    status: "In Triage",
    reporter: "David Levy",
    assignee: "Robert Mills",
    customFields: {
      requestType: "PHYSICAL",
      targetAuth: "DSP5",
      neededBy: "2024-06-01",
      urgency: "NORMAL",
      destinationCountries: ["Israel"],
      endUserOrg: "Israeli Aerospace Industries",
      consigneeOrg: null,
      intermediaries: [],
      itemRefs: [
        { partNumber: "PAR-3000-A", descriptionGeneric: "Phased array radar assembly" },
        { partNumber: "PAR-3000-PS", descriptionGeneric: "Power supply module" },
        { partNumber: "PAR-3000-CP", descriptionGeneric: "Control processor unit" }
      ],
      valueEstimateUsd: 15500000,
      links: [
        { label: "Opportunity Brief", urlPlaceholder: "https://internal.example/opportunities/IL-2024-0012" },
        { label: "IAI Company Profile", urlPlaceholder: "https://internal.example/customers/iai-israel" }
      ]
    },
    comments: [
      { author: "David Levy", timestamp: "2024-01-27T14:10:00Z", bodySanitized: "High-value opportunity. Customer has expressed strong interest. Need to move quickly on authorization." },
      { author: "Robert Mills", timestamp: "2024-01-28T10:10:00Z", bodySanitized: "Initiating due diligence on new customer. Will need comprehensive screening before proceeding." }
    ]
  },
  {
    id: "jira-010",
    key: "ITAR-2024-0187",
    summary: "Technical assistance agreement - Engineering support to South Korea",
    description: "Hyundai Rotem requesting technical assistance for integration of our propulsion components into their platform. 12-month program with our engineers providing on-site support in Changwon.",
    createdAt: "2024-01-28T08:30:00Z",
    updatedAt: "2024-01-28T08:30:00Z",
    status: "New",
    reporter: "Park Ji-Hoon",
    assignee: null,
    customFields: {
      requestType: "DEFENSE_SERVICE",
      targetAuth: "TAA",
      neededBy: "2024-07-01",
      urgency: "NORMAL",
      destinationCountries: ["South Korea"],
      endUserOrg: "Hyundai Rotem Company",
      consigneeOrg: null,
      intermediaries: [],
      itemRefs: [
        { partNumber: "SVC-ENG-INT", descriptionGeneric: "Engineering integration support services" },
        { partNumber: "TDP-PROP-500", descriptionGeneric: "Propulsion system integration guide" }
      ],
      valueEstimateUsd: 4800000,
      links: [
        { label: "Statement of Work", urlPlaceholder: "https://internal.example/contracts/KR-2024-0008-SOW" },
        { label: "Hyundai Rotem Profile", urlPlaceholder: "https://internal.example/customers/hyundai-rotem" }
      ]
    },
    comments: [
      { author: "Park Ji-Hoon", timestamp: "2024-01-28T08:35:00Z", bodySanitized: "Customer has signed letter of intent. Awaiting TAA approval to finalize contract." }
    ]
  }
];

// Export for use in other modules
window.jiraIssues = jiraIssues;
