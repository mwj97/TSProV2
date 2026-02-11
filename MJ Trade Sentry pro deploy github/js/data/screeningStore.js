// RPS (Restricted Party Screening) Store
// Manages party registry, screening results, queue, compliance decisions, and return flows
// DEMO ONLY - MOCK DATA - NOT FOR OPERATIONAL USE

// ==================== CONSOLIDATED PARTY REGISTRY ====================
const partyRegistry = [
  {
    partyId: 'PTY-001',
    legalName: 'BAE Systems Australia Pty Ltd',
    aliases: ['BAE Australia', 'BAE Systems Defence'],
    type: 'Customer',
    country: 'Australia',
    countryCode: 'AU',
    address: '1250 Dandenong Road, Chadstone, VIC 3148',
    governmentAffiliated: true,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-001', 'LIC-2024-015'],
    linkedExports: ['EXP-2024-0042', 'EXP-2024-0078'],
    linkedCases: ['CASE-001', 'CASE-003'],
    riskScore: 18,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-01',
    screeningProvider: 'Both',
    notes: 'Established defense contractor, NATO ally'
  },
  {
    partyId: 'PTY-002',
    legalName: 'Kongsberg Defence & Aerospace AS',
    aliases: ['KDA', 'Kongsberg Defence'],
    type: 'Supplier',
    country: 'Norway',
    countryCode: 'NO',
    address: 'Sveanvägen 56, 0605 Oslo',
    governmentAffiliated: true,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-005', 'LIC-2024-022'],
    linkedExports: ['EXP-2024-0091', 'EXP-2024-0105'],
    linkedCases: ['CASE-002'],
    riskScore: 22,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-01-28',
    screeningProvider: 'Both',
    notes: 'Norwegian defense supplier, NATO member'
  },
  {
    partyId: 'PTY-003',
    legalName: 'Leonardo S.p.A. - DRS Technologies Division',
    aliases: ['Leonardo DRS', 'DRS Group Italy'],
    type: 'Supplier',
    country: 'Italy',
    countryCode: 'IT',
    address: 'Piazza Monte Grappa 4, 00195 Rome',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-008'],
    linkedExports: ['EXP-2024-0053'],
    linkedCases: ['CASE-005'],
    riskScore: 25,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-03',
    screeningProvider: 'Dow Jones',
    notes: 'European defense contractor, NATO member'
  },
  {
    partyId: 'PTY-004',
    legalName: 'Elbit Systems Ltd',
    aliases: ['Elbit', 'Elbit Electro-Optics'],
    type: 'Supplier',
    country: 'Israel',
    countryCode: 'IL',
    address: '4 Rabin Street, Ramat Hasharon 4695000',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-012', 'LIC-2024-019'],
    linkedExports: ['EXP-2024-0062', 'EXP-2024-0110'],
    linkedCases: ['CASE-007', 'CASE-008'],
    riskScore: 35,
    riskLevel: 'Medium',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-01-30',
    screeningProvider: 'Both',
    notes: 'Israeli defense systems provider, heightened scrutiny on tech transfer'
  },
  {
    partyId: 'PTY-005',
    legalName: 'Hanwha Defense Co., Ltd',
    aliases: ['Hanwha', 'Hanwha Q Cells'],
    type: 'End-User',
    country: 'South Korea',
    countryCode: 'KR',
    address: '521 Teheran-ro, Gangnam-gu, Seoul 06159',
    governmentAffiliated: true,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-011'],
    linkedExports: ['EXP-2024-0087'],
    linkedCases: ['CASE-009'],
    riskScore: 42,
    riskLevel: 'Medium',
    screeningStatus: 'Potential Match',
    lastScreenedDate: '2026-02-04',
    screeningProvider: 'Dow Jones',
    notes: 'South Korean defense manufacturer, requires heightened screening'
  },
  {
    partyId: 'PTY-006',
    legalName: 'Saudi Arabian Military Industries Company',
    aliases: ['SAMI', 'Saudi Defence'],
    type: 'End-User',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    address: 'Al Faisaliyah Centre, Riyadh 11311',
    governmentAffiliated: true,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-018'],
    linkedExports: ['EXP-2024-0115'],
    linkedCases: ['CASE-010'],
    riskScore: 58,
    riskLevel: 'High',
    screeningStatus: 'Match',
    lastScreenedDate: '2026-02-02',
    screeningProvider: 'Both',
    notes: 'Government entity, OFAC-related screening required, PEP hits'
  },
  {
    partyId: 'PTY-007',
    legalName: 'Rheinmetall AG',
    aliases: ['Rheinmetall Defence', 'RHM'],
    type: 'Supplier',
    country: 'Germany',
    countryCode: 'DE',
    address: 'Düsselorf 40477, Rheinmetall Platz 1',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-009'],
    linkedExports: ['EXP-2024-0068'],
    linkedCases: ['CASE-004'],
    riskScore: 28,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-01-29',
    screeningProvider: 'Both',
    notes: 'German defense contractor, NATO ally'
  },
  {
    partyId: 'PTY-008',
    legalName: 'Thales Group S.A.S.',
    aliases: ['Thales', 'Thales Defence'],
    type: 'Supplier',
    country: 'France',
    countryCode: 'FR',
    address: '1 Avenue Augustin Fresnel, 78140 Vélizy-Villacoublay',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-014', 'LIC-2024-023'],
    linkedExports: ['EXP-2024-0095', 'EXP-2024-0120'],
    linkedCases: ['CASE-006', 'CASE-011'],
    riskScore: 24,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-01-31',
    screeningProvider: 'Kreller',
    notes: 'French defense contractor, NATO ally'
  },
  {
    partyId: 'PTY-009',
    legalName: 'Raytheon Technologies Corporation',
    aliases: ['RTX', 'Raytheon', 'Collins Aerospace'],
    type: 'Customer',
    country: 'United States',
    countryCode: 'US',
    address: '4501 Forum Boulevard, Arlington, VA 22203',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-002', 'LIC-2024-013'],
    linkedExports: ['EXP-2024-0038', 'EXP-2024-0075'],
    linkedCases: ['CASE-012', 'CASE-013'],
    riskScore: 15,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-05',
    screeningProvider: 'Both',
    notes: 'Major U.S. defense contractor'
  },
  {
    partyId: 'PTY-010',
    legalName: 'Lockheed Martin Corporation',
    aliases: ['LMT', 'Lockheed', 'Martin Marietta'],
    type: 'Customer',
    country: 'United States',
    countryCode: 'US',
    address: '86 Pittsfield Road, Lenoir City, TN 37771',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-003', 'LIC-2024-020'],
    linkedExports: ['EXP-2024-0045', 'EXP-2024-0088'],
    linkedCases: ['CASE-014', 'CASE-015'],
    riskScore: 16,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-04',
    screeningProvider: 'Both',
    notes: 'Major U.S. defense contractor'
  },
  {
    partyId: 'PTY-011',
    legalName: 'Northrop Grumman Corporation',
    aliases: ['NOC', 'Northrop', 'NG Aerospace'],
    type: 'Customer',
    country: 'United States',
    countryCode: 'US',
    address: '2980 Fairview Park Drive, Falls Church, VA 22042',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-004', 'LIC-2024-021'],
    linkedExports: ['EXP-2024-0052', 'EXP-2024-0102'],
    linkedCases: ['CASE-016', 'CASE-017'],
    riskScore: 17,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-03',
    screeningProvider: 'Kreller',
    notes: 'Major U.S. defense contractor'
  },
  {
    partyId: 'PTY-012',
    legalName: 'General Dynamics Corporation',
    aliases: ['GD', 'General Dynamics Defence'],
    type: 'Customer',
    country: 'United States',
    countryCode: 'US',
    address: '11011 Sunset Hills Road, Reston, VA 20190',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-006'],
    linkedExports: ['EXP-2024-0058'],
    linkedCases: ['CASE-018'],
    riskScore: 18,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-02',
    screeningProvider: 'Both',
    notes: 'Major U.S. defense contractor'
  },
  {
    partyId: 'PTY-013',
    legalName: 'Boeing Defence, Space & Security',
    aliases: ['Boeing', 'BDS Division'],
    type: 'Customer',
    country: 'United States',
    countryCode: 'US',
    address: 'PO Box 3999, Seattle, WA 98124',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-007', 'LIC-2024-024'],
    linkedExports: ['EXP-2024-0065', 'EXP-2024-0125'],
    linkedCases: ['CASE-019', 'CASE-020'],
    riskScore: 19,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-01-27',
    screeningProvider: 'Both',
    notes: 'Major U.S. defense contractor'
  },
  {
    partyId: 'PTY-014',
    legalName: 'Airbus Defence and Space',
    aliases: ['Airbus', 'ADS'],
    type: 'Supplier',
    country: 'Spain',
    countryCode: 'ES',
    address: '5 rue Tarfaya, 78140 Vélizy-Villacoublay',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-017'],
    linkedExports: ['EXP-2024-0112'],
    linkedCases: ['CASE-021'],
    riskScore: 26,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-01',
    screeningProvider: 'Dow Jones',
    notes: 'European aerospace and defense, NATO ally'
  },
  {
    partyId: 'PTY-015',
    legalName: 'Rolls-Royce plc',
    aliases: ['Rolls Royce', 'RR Defence'],
    type: 'Supplier',
    country: 'United Kingdom',
    countryCode: 'GB',
    address: 'PO Box 31, Derby, DE24 8BJ',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-010'],
    linkedExports: ['EXP-2024-0072'],
    linkedCases: ['CASE-022'],
    riskScore: 20,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-03',
    screeningProvider: 'Both',
    notes: 'UK defense contractor, Five Eyes ally'
  },
  {
    partyId: 'PTY-016',
    legalName: 'Advanced Propulsion Ltd (APL)',
    aliases: ['APL', 'AP Technologies'],
    type: 'Consignee',
    country: 'United Kingdom',
    countryCode: 'GB',
    address: '42 Castle Street, Manchester, M3 4LZ',
    governmentAffiliated: false,
    militaryAffiliated: false,
    linkedLicenses: ['LIC-2024-016'],
    linkedExports: ['EXP-2024-0080'],
    linkedCases: ['CASE-023'],
    riskScore: 32,
    riskLevel: 'Medium',
    screeningStatus: 'Potential Match',
    lastScreenedDate: '2026-02-04',
    screeningProvider: 'Dow Jones',
    notes: 'Private aerospace supplier, fuzzy match on name similarity'
  },
  {
    partyId: 'PTY-017',
    legalName: 'Precision Optics Manufacturing GmbH',
    aliases: ['POM', 'Precision Optics'],
    type: 'Supplier',
    country: 'Germany',
    countryCode: 'DE',
    address: 'Industriestraße 24, 73760 Ostfildern',
    governmentAffiliated: false,
    militaryAffiliated: false,
    linkedLicenses: ['LIC-2024-025'],
    linkedExports: ['EXP-2024-0130'],
    linkedCases: ['CASE-024'],
    riskScore: 38,
    riskLevel: 'Medium',
    screeningStatus: 'Match',
    lastScreenedDate: '2026-02-05',
    screeningProvider: 'Kreller',
    notes: 'German optical manufacturer, entity on BIS Entity List'
  },
  {
    partyId: 'PTY-018',
    legalName: 'TechTrade Logistics AG',
    aliases: ['TechTrade', 'TTL'],
    type: 'Intermediary',
    country: 'Switzerland',
    countryCode: 'CH',
    address: 'Bahnhofstrasse 42, 8001 Zurich',
    governmentAffiliated: false,
    militaryAffiliated: false,
    linkedLicenses: ['LIC-2024-026'],
    linkedExports: ['EXP-2024-0135'],
    linkedCases: ['CASE-025'],
    riskScore: 52,
    riskLevel: 'High',
    screeningStatus: 'Match',
    lastScreenedDate: '2026-02-04',
    screeningProvider: 'Both',
    notes: 'Logistics intermediary, flagged for diversion risk, listed on Denied Persons List'
  },
  {
    partyId: 'PTY-019',
    legalName: 'Global Trade Solutions Inc',
    aliases: ['GTS', 'Global Trade'],
    type: 'Intermediary',
    country: 'Hong Kong',
    countryCode: 'HK',
    address: 'Unit 2001, 20/F, World Wide House, 19 Des Voeux Road, Central',
    governmentAffiliated: false,
    militaryAffiliated: false,
    linkedLicenses: [],
    linkedExports: ['EXP-2024-0140'],
    linkedCases: ['CASE-026'],
    riskScore: 75,
    riskLevel: 'Critical',
    screeningStatus: 'Match',
    lastScreenedDate: '2026-02-06',
    screeningProvider: 'Both',
    notes: 'Hong Kong intermediary, OFAC SDN match confirmed, blocked for diversion concerns'
  },
  {
    partyId: 'PTY-020',
    legalName: 'Shanghai Precision Instruments Co., Ltd',
    aliases: ['SPIC', 'Shanghai Precision'],
    type: 'Consignee',
    country: 'China',
    countryCode: 'CN',
    address: '1200 Huangpu Road, Huangpu District, Shanghai',
    governmentAffiliated: true,
    militaryAffiliated: true,
    linkedLicenses: [],
    linkedExports: [],
    linkedCases: [],
    riskScore: 95,
    riskLevel: 'Critical',
    screeningStatus: 'Match',
    lastScreenedDate: '2026-01-15',
    screeningProvider: 'Both',
    notes: 'Chinese SOE with military affiliation, 126.1 prohibited country, cannot engage'
  },
  {
    partyId: 'PTY-021',
    legalName: 'Advanced Electronic Systems LLC',
    aliases: ['AES', 'Advanced Electronics'],
    type: 'End-User',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    address: 'Building A, Dubai Silicon Oasis, Dubai 215004',
    governmentAffiliated: false,
    militaryAffiliated: false,
    linkedLicenses: ['LIC-2024-027'],
    linkedExports: ['EXP-2024-0145'],
    linkedCases: ['CASE-027'],
    riskScore: 48,
    riskLevel: 'Medium',
    screeningStatus: 'Potential Match',
    lastScreenedDate: '2026-02-05',
    screeningProvider: 'Dow Jones',
    notes: 'UAE end user, PEP connection flagged, awaiting disposition'
  },
  {
    partyId: 'PTY-022',
    legalName: 'Defence Research Institute (DRI)',
    aliases: ['DRI', 'National Research Institute'],
    type: 'End-User',
    country: 'India',
    countryCode: 'IN',
    address: 'Defense Research and Development Organisation Campus, New Delhi 110012',
    governmentAffiliated: true,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-028'],
    linkedExports: ['EXP-2024-0150'],
    linkedCases: ['CASE-028'],
    riskScore: 45,
    riskLevel: 'Medium',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-03',
    screeningProvider: 'Both',
    notes: 'Indian government research institution, DRDO affiliate, requires authorization'
  },
  {
    partyId: 'PTY-023',
    legalName: 'DCNS (Direction des Constructions Navales)',
    aliases: ['DCNS', 'Naval Group'],
    type: 'Customer',
    country: 'France',
    countryCode: 'FR',
    address: '44 rue Marceau, 92400 Courbevoie',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-029'],
    linkedExports: ['EXP-2024-0155'],
    linkedCases: ['CASE-029'],
    riskScore: 30,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-02',
    screeningProvider: 'Kreller',
    notes: 'French naval contractor, NATO ally'
  },
  {
    partyId: 'PTY-024',
    legalName: 'Saab AB',
    aliases: ['Saab', 'Saab Systems'],
    type: 'Supplier',
    country: 'Sweden',
    countryCode: 'SE',
    address: 'Linköping 581 88, Sweden',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-030'],
    linkedExports: ['EXP-2024-0160'],
    linkedCases: ['CASE-030'],
    riskScore: 21,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-01',
    screeningProvider: 'Both',
    notes: 'Swedish defense contractor, NATO member'
  },
  {
    partyId: 'PTY-025',
    legalName: 'TransGlobal Export Services Ltd',
    aliases: ['TGES', 'TransGlobal'],
    type: 'Intermediary',
    country: 'Singapore',
    countryCode: 'SG',
    address: 'Marina Bay Financial Centre, 8 Marina Boulevard, Singapore 018981',
    governmentAffiliated: false,
    militaryAffiliated: false,
    linkedLicenses: [],
    linkedExports: ['EXP-2024-0165'],
    linkedCases: ['CASE-031'],
    riskScore: 65,
    riskLevel: 'High',
    screeningStatus: 'Pending',
    lastScreenedDate: null,
    screeningProvider: null,
    notes: 'Singapore intermediary, pending initial screening, flagged for unverified list'
  },
  {
    partyId: 'PTY-026',
    legalName: 'Quantum Aerospace Systems Inc',
    aliases: ['QAS', 'Quantum Aerospace'],
    type: 'Customer',
    country: 'United States',
    countryCode: 'US',
    address: '2500 Wilson Boulevard, Suite 1050, Arlington, VA 22201',
    governmentAffiliated: false,
    militaryAffiliated: false,
    linkedLicenses: ['LIC-2024-031'],
    linkedExports: ['EXP-2024-0170'],
    linkedCases: ['CASE-032'],
    riskScore: 28,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-04',
    screeningProvider: 'Dow Jones',
    notes: 'U.S. aerospace supplier, cleared after false positive disposition'
  },
  {
    partyId: 'PTY-027',
    legalName: 'Nordic Security Systems AS',
    aliases: ['NSS', 'Nordic Security'],
    type: 'Supplier',
    country: 'Denmark',
    countryCode: 'DK',
    address: 'Lyngby Hovedgade 1, 2800 Lyngby',
    governmentAffiliated: false,
    militaryAffiliated: true,
    linkedLicenses: ['LIC-2024-032'],
    linkedExports: ['EXP-2024-0175'],
    linkedCases: ['CASE-033'],
    riskScore: 23,
    riskLevel: 'Low',
    screeningStatus: 'Clear',
    lastScreenedDate: '2026-02-03',
    screeningProvider: 'Both',
    notes: 'Danish defense supplier, NATO ally'
  }
];

// ==================== SCREENING RESULTS ====================
const screeningResults = [
  {
    screeningId: 'SCR-001',
    partyId: 'PTY-001',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-01',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00001',
      responseTime: 245,
      listsChecked: ['OFAC SDN', 'BIS Entity List', 'Denied Persons List']
    }
  },
  {
    screeningId: 'SCR-002',
    partyId: 'PTY-001',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-01',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00542',
      responseTime: 318,
      listsChecked: ['PEP', 'Adverse Media', 'SOE']
    }
  },
  {
    screeningId: 'SCR-003',
    partyId: 'PTY-002',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-28',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00002',
      responseTime: 198,
      listsChecked: ['OFAC SDN', 'BIS Entity List', 'Military End-User List']
    }
  },
  {
    screeningId: 'SCR-004',
    partyId: 'PTY-002',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-28',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00543',
      responseTime: 287,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-005',
    partyId: 'PTY-006',
    provider: 'Kreller',
    listType: 'OFAC SDN',
    matchType: 'Exact',
    matchConfidence: 98,
    matchedName: 'Saudi Arabian Military Industries Company',
    matchedListEntry: {
      name: 'Saudi Arabian Military Industries Company',
      alternateNames: ['SAMI'],
      sdnNumber: '1234567',
      references: ['BIS Order']
    },
    screenedDate: '2026-02-02',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00003',
      responseTime: 156,
      listsChecked: ['OFAC SDN', 'BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-006',
    partyId: 'PTY-006',
    provider: 'Dow Jones',
    listType: 'PEP',
    matchType: 'Exact',
    matchConfidence: 95,
    matchedName: 'SAMI Corporate Officers',
    matchedListEntry: {
      pepStatus: 'Government Official - Saudi Arabia',
      riskCategory: 'High'
    },
    screenedDate: '2026-02-02',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00544',
      responseTime: 402,
      listsChecked: ['PEP', 'SOE', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-007',
    partyId: 'PTY-018',
    provider: 'Kreller',
    listType: 'Denied Persons List',
    matchType: 'Exact',
    matchConfidence: 99,
    matchedName: 'TechTrade Logistics AG',
    matchedListEntry: {
      dplEntry: '12345',
      name: 'TechTrade Logistics AG',
      federalRegisterNotice: '87 FR 12345 (Mar 1, 2022)',
      licenseRequirement: 'BIS Form 748'
    },
    screenedDate: '2026-02-04',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00004',
      responseTime: 178,
      listsChecked: ['Denied Persons List']
    }
  },
  {
    screeningId: 'SCR-008',
    partyId: 'PTY-018',
    provider: 'Dow Jones',
    listType: 'Adverse Media',
    matchType: 'Exact',
    matchConfidence: 92,
    matchedName: 'TechTrade Logistics AG',
    matchedListEntry: {
      headline: 'Swiss Logistics Company Sanctioned for Diversion Risks',
      source: 'Reuters',
      date: '2024-08-15',
      summary: 'Company flagged for facilitating illicit exports'
    },
    screenedDate: '2026-02-04',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00545',
      responseTime: 521,
      listsChecked: ['Adverse Media', 'OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-009',
    partyId: 'PTY-019',
    provider: 'Kreller',
    listType: 'OFAC SDN',
    matchType: 'Exact',
    matchConfidence: 100,
    matchedName: 'Global Trade Solutions Inc',
    matchedListEntry: {
      name: 'Global Trade Solutions Inc',
      sdnNumber: '2847593',
      aliases: ['Global Trade', 'GTS Hong Kong'],
      address: 'Unit 2001, 20/F, World Wide House, 19 Des Voeux Road, Central, Hong Kong'
    },
    screenedDate: '2026-02-06',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00005',
      responseTime: 134,
      listsChecked: ['OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-010',
    partyId: 'PTY-019',
    provider: 'Dow Jones',
    listType: 'State-Owned Enterprise',
    matchType: 'Fuzzy',
    matchConfidence: 87,
    matchedName: 'Global Trade Solutions',
    matchedListEntry: {
      entityName: 'Global Trade Solutions Inc',
      ownership: 'Chinese Government Linked',
      sanctionStatus: 'OFAC SDN Designee'
    },
    screenedDate: '2026-02-06',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00546',
      responseTime: 445,
      listsChecked: ['SOE', 'OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-011',
    partyId: 'PTY-017',
    provider: 'Kreller',
    listType: 'BIS Entity List',
    matchType: 'Exact',
    matchConfidence: 96,
    matchedName: 'Precision Optics Manufacturing GmbH',
    matchedListEntry: {
      ecn: 'ENTITIES-GERMANY-BIS-2024',
      name: 'Precision Optics Manufacturing GmbH',
      reason: 'Proliferation of semiconductor manufacturing equipment',
      country: 'Germany'
    },
    screenedDate: '2026-02-05',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00006',
      responseTime: 267,
      listsChecked: ['BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-012',
    partyId: 'PTY-016',
    provider: 'Dow Jones',
    listType: 'Unverified List',
    matchType: 'Fuzzy',
    matchConfidence: 68,
    matchedName: 'Advanced Propulsion Technologies Ltd',
    matchedListEntry: {
      listEntry: 'Potential diversion risk identified',
      confidence: 'Medium',
      lastUpdated: '2025-11-20'
    },
    screenedDate: '2026-02-04',
    status: 'Under Review',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00547',
      responseTime: 389,
      listsChecked: ['Unverified List', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-013',
    partyId: 'PTY-005',
    provider: 'Dow Jones',
    listType: 'Military End-User List',
    matchType: 'Fuzzy',
    matchConfidence: 73,
    matchedName: 'Hanwha Q - Defence Sector',
    matchedListEntry: {
      entity: 'Hanwha Defence Co., Ltd',
      militaryAffiliation: 'South Korean Ministry of Defence',
      controlListItems: ['Cryptographic equipment']
    },
    screenedDate: '2026-02-04',
    status: 'Under Review',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00548',
      responseTime: 356,
      listsChecked: ['Military End-User List', 'PEP']
    }
  },
  {
    screeningId: 'SCR-014',
    partyId: 'PTY-021',
    provider: 'Dow Jones',
    listType: 'PEP',
    matchType: 'Fuzzy',
    matchConfidence: 71,
    matchedName: 'Advanced Electronic Systems (Dubai)',
    matchedListEntry: {
      pepName: 'Company associated with high-ranking UAE official',
      relationship: 'Owned by government-connected individual',
      riskLevel: 'Medium'
    },
    screenedDate: '2026-02-05',
    status: 'Under Review',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00549',
      responseTime: 478,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-015',
    partyId: 'PTY-026',
    provider: 'Kreller',
    listType: 'BIS Entity List',
    matchType: 'Fuzzy',
    matchConfidence: 52,
    matchedName: 'Quantum Systems Inc',
    matchedListEntry: {
      name: 'Quantum Systems Inc',
      ecn: 'ENTITIES-MULTI-BIS-2023',
      reason: 'Similar name pattern',
      confidence: 'Low'
    },
    screenedDate: '2026-02-04',
    status: 'False Positive',
    disposition: {
      dispositionDate: '2026-02-04',
      dispositionBy: 'Jennifer Walsh (Compliance Manager)',
      rationale: 'Name similarity only. Verified legal entity registration. No beneficial ownership concerns. Different business line (aerospace systems vs. optics). Cleared for engagement.',
      whitelisted: true
    },
    screeningDetails: {
      requestId: 'KRL-2026-00007',
      responseTime: 189,
      listsChecked: ['BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-016',
    partyId: 'PTY-026',
    provider: 'Dow Jones',
    listType: 'Adverse Media',
    matchType: 'Fuzzy',
    matchConfidence: 58,
    matchedName: 'Quantum Systems Corp',
    matchedListEntry: {
      headline: 'Quantum Systems reports compliance issue',
      source: 'Reuters',
      date: '2023-06-10',
      summary: 'Different company, similar name'
    },
    screenedDate: '2026-02-04',
    status: 'False Positive',
    disposition: {
      dispositionDate: '2026-02-04',
      dispositionBy: 'Jennifer Walsh (Compliance Manager)',
      rationale: 'Article pertains to different Quantum Systems Corp (private equity firm). Our party is Quantum Aerospace Systems Inc (aerospace supplier). Different jurisdictions and business models. No connection established.',
      whitelisted: true
    },
    screeningDetails: {
      requestId: 'DJ-2026-00550',
      responseTime: 502,
      listsChecked: ['Adverse Media']
    }
  },
  {
    screeningId: 'SCR-017',
    partyId: 'PTY-020',
    provider: 'Kreller',
    listType: 'OFAC SDN',
    matchType: 'Exact',
    matchConfidence: 100,
    matchedName: 'Shanghai Precision Instruments Co., Ltd',
    matchedListEntry: {
      name: 'Shanghai Precision Instruments Co., Ltd',
      sdnNumber: '3456789',
      chineseName: '上海精密仪器有限公司',
      militaryAffiliation: 'People\'s Liberation Army (PLA) connected'
    },
    screenedDate: '2026-01-15',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00008',
      responseTime: 142,
      listsChecked: ['OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-018',
    partyId: 'PTY-020',
    provider: 'Dow Jones',
    listType: 'State-Owned Enterprise',
    matchType: 'Exact',
    matchConfidence: 97,
    matchedName: 'Shanghai Precision Instruments Co., Ltd',
    matchedListEntry: {
      soeDesignation: 'Chinese Government Linked Entity',
      militaryAffiliation: 'PLA General Armaments Department',
      sanctionStatus: 'OFAC SDN Designee'
    },
    screenedDate: '2026-01-15',
    status: 'Confirmed Match',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00551',
      responseTime: 334,
      listsChecked: ['SOE', 'OFAC SDN', 'Military End-User List']
    }
  },
  {
    screeningId: 'SCR-019',
    partyId: 'PTY-025',
    provider: 'Kreller',
    listType: 'Unverified List',
    matchType: 'Fuzzy',
    matchConfidence: 64,
    matchedName: 'TransGlobal Export',
    matchedListEntry: {
      entry: 'Potential intermediary with unverified end-use certifications',
      riskIndicators: ['Transshipment pattern', 'Multiple jurisdictions'],
      recommendation: 'Heightened due diligence required'
    },
    screenedDate: null,
    status: 'Pending',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-PENDING-001',
      responseTime: null,
      listsChecked: []
    }
  },
  {
    screeningId: 'SCR-020',
    partyId: 'PTY-025',
    provider: 'Dow Jones',
    listType: 'Unverified List',
    matchType: 'Fuzzy',
    matchConfidence: 59,
    matchedName: 'TransGlobal Services',
    matchedListEntry: {
      entry: 'Singapore-based logistics firm with international trade focus',
      riskFactors: ['Emerging market focus', 'Limited transparency'],
      recommendation: 'Further investigation recommended'
    },
    screenedDate: null,
    status: 'Pending',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-PENDING-001',
      responseTime: null,
      listsChecked: []
    }
  },
  {
    screeningId: 'SCR-021',
    partyId: 'PTY-004',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-30',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00009',
      responseTime: 203,
      listsChecked: ['OFAC SDN', 'BIS Entity List', 'Denied Persons List']
    }
  },
  {
    screeningId: 'SCR-022',
    partyId: 'PTY-004',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-30',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00552',
      responseTime: 296,
      listsChecked: ['PEP', 'Adverse Media', 'SOE']
    }
  },
  {
    screeningId: 'SCR-023',
    partyId: 'PTY-003',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00553',
      responseTime: 312,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-024',
    partyId: 'PTY-007',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-29',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00010',
      responseTime: 188,
      listsChecked: ['OFAC SDN', 'BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-025',
    partyId: 'PTY-007',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-29',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00554',
      responseTime: 278,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-026',
    partyId: 'PTY-008',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-31',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00011',
      responseTime: 215,
      listsChecked: ['OFAC SDN', 'BIS Entity List', 'Denied Persons List']
    }
  },
  {
    screeningId: 'SCR-027',
    partyId: 'PTY-009',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-05',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00012',
      responseTime: 156,
      listsChecked: ['OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-028',
    partyId: 'PTY-009',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-05',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00555',
      responseTime: 324,
      listsChecked: ['PEP', 'Adverse Media', 'SOE']
    }
  },
  {
    screeningId: 'SCR-029',
    partyId: 'PTY-010',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-04',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00013',
      responseTime: 172,
      listsChecked: ['OFAC SDN', 'BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-030',
    partyId: 'PTY-010',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-04',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00556',
      responseTime: 298,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-031',
    partyId: 'PTY-011',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00014',
      responseTime: 191,
      listsChecked: ['OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-032',
    partyId: 'PTY-012',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-02',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00015',
      responseTime: 164,
      listsChecked: ['OFAC SDN', 'BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-033',
    partyId: 'PTY-012',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-02',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00557',
      responseTime: 287,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-034',
    partyId: 'PTY-013',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-27',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00016',
      responseTime: 178,
      listsChecked: ['OFAC SDN', 'BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-035',
    partyId: 'PTY-013',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-01-27',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00558',
      responseTime: 312,
      listsChecked: ['PEP', 'Adverse Media', 'SOE']
    }
  },
  {
    screeningId: 'SCR-036',
    partyId: 'PTY-014',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-01',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00559',
      responseTime: 298,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-037',
    partyId: 'PTY-015',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00017',
      responseTime: 145,
      listsChecked: ['OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-038',
    partyId: 'PTY-015',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00560',
      responseTime: 305,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-039',
    partyId: 'PTY-022',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00018',
      responseTime: 198,
      listsChecked: ['OFAC SDN', 'BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-040',
    partyId: 'PTY-022',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00561',
      responseTime: 334,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-041',
    partyId: 'PTY-023',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-02',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00019',
      responseTime: 167,
      listsChecked: ['OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-042',
    partyId: 'PTY-024',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-01',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00020',
      responseTime: 154,
      listsChecked: ['OFAC SDN', 'BIS Entity List']
    }
  },
  {
    screeningId: 'SCR-043',
    partyId: 'PTY-024',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-01',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00562',
      responseTime: 289,
      listsChecked: ['PEP', 'Adverse Media']
    }
  },
  {
    screeningId: 'SCR-044',
    partyId: 'PTY-027',
    provider: 'Kreller',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'KRL-2026-00021',
      responseTime: 181,
      listsChecked: ['OFAC SDN']
    }
  },
  {
    screeningId: 'SCR-045',
    partyId: 'PTY-027',
    provider: 'Dow Jones',
    listType: 'No Match',
    matchType: 'No Match',
    matchConfidence: 0,
    matchedName: null,
    matchedListEntry: null,
    screenedDate: '2026-02-03',
    status: 'Clear',
    disposition: null,
    screeningDetails: {
      requestId: 'DJ-2026-00563',
      responseTime: 301,
      listsChecked: ['PEP', 'Adverse Media']
    }
  }
];

// ==================== SCREENING QUEUE ====================
const screeningQueue = [
  {
    queueId: 'QUE-001',
    partyId: 'PTY-025',
    triggerSource: 'Jira Intake',
    triggerDetails: 'New export case TRAD-1045 requires screening of intermediary party',
    requestedDate: '2026-02-06',
    status: 'Queued',
    provider: 'Both'
  },
  {
    queueId: 'QUE-002',
    partyId: 'PTY-028',
    triggerSource: 'Manual',
    triggerDetails: 'Manual screening request from Compliance department',
    requestedDate: '2026-02-06',
    status: 'Queued',
    provider: 'Kreller'
  },
  {
    queueId: 'QUE-003',
    partyId: 'PTY-029',
    triggerSource: 'Party Update',
    triggerDetails: 'Address and beneficial ownership update triggers rescreening',
    requestedDate: '2026-02-05',
    status: 'In Progress',
    provider: 'Both'
  },
  {
    queueId: 'QUE-004',
    partyId: 'PTY-030',
    triggerSource: 'Recurring Batch',
    triggerDetails: 'Quarterly recurring screening run',
    requestedDate: '2026-02-01',
    status: 'Complete',
    provider: 'Both'
  },
  {
    queueId: 'QUE-005',
    partyId: 'PTY-031',
    triggerSource: 'New Transaction',
    triggerDetails: 'Repeat customer for new transaction type (deemed export)',
    requestedDate: '2026-02-04',
    status: 'Queued',
    provider: 'Dow Jones'
  }
];

// ==================== COMPLIANCE DECISIONS ====================
const complianceDecisions = [
  {
    decisionId: 'DEC-001',
    caseId: 'CASE-001',
    exportId: null,
    transactionRef: null,
    type: 'Pre-Shipment Check',
    parties: [
      { partyId: 'PTY-001', role: 'Customer', screeningStatus: 'Clear' },
      { partyId: 'PTY-009', role: 'Supplier', screeningStatus: 'Clear' }
    ],
    classification: {
      jurisdiction: 'ITAR',
      category: 'XI(a)(4)',
      eccn: null
    },
    authorization: {
      type: 'DSP-5',
      number: 'DSP-5-2024-00147',
      status: 'Active',
      exemptionBasis: null
    },
    decision: 'CLEARED',
    decisionBasis: 'All parties cleared through screening. License DSP-5-2024-00147 issued by DDTC and active. Transaction complies with all ITAR requirements.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-02-01',
    decidedBy: 'SYSTEM_AUTO',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-01T14:23:00Z',
        field: 'Screening Status',
        value: 'CLEARED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-01T14:24:15Z',
        field: 'Authorization Status',
        value: 'DSP-5-2024-00147'
      },
      {
        system: 'Oracle SCM',
        status: 'Pushed',
        pushedDate: '2026-02-01T14:25:30Z',
        field: 'Compliance Clearance',
        value: 'APPROVED'
      }
    ]
  },
  {
    decisionId: 'DEC-002',
    caseId: 'CASE-002',
    exportId: null,
    transactionRef: null,
    type: 'License Application',
    parties: [
      { partyId: 'PTY-002', role: 'End-User', screeningStatus: 'Clear' },
      { partyId: 'PTY-007', role: 'Supplier', screeningStatus: 'Clear' }
    ],
    classification: {
      jurisdiction: 'EAR',
      category: '3A001',
      eccn: null
    },
    authorization: {
      type: 'License',
      number: 'EAR-2024-01234',
      status: 'Active',
      exemptionBasis: null
    },
    decision: 'CLEARED',
    decisionBasis: 'Norwegian end-user cleared for NATO-compatible equipment. License EAR-2024-01234 issued by BIS. All restrictions met.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-01-28',
    decidedBy: 'Robert Hayes (Trade Compliance Officer)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-01-28T09:15:00Z',
        field: 'Screening Status',
        value: 'CLEARED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-01-28T09:16:45Z',
        field: 'Authorization Status',
        value: 'EAR-2024-01234'
      }
    ]
  },
  {
    decisionId: 'DEC-003',
    caseId: 'CASE-010',
    exportId: null,
    transactionRef: null,
    type: 'Pre-Shipment Check',
    parties: [
      { partyId: 'PTY-006', role: 'End-User', screeningStatus: 'Match' }
    ],
    classification: {
      jurisdiction: 'ITAR',
      category: 'XI(a)(1)',
      eccn: null
    },
    authorization: {
      type: 'DSP-5',
      number: null,
      status: 'Pending',
      exemptionBasis: null
    },
    decision: 'HOLD',
    decisionBasis: 'End-user SAMI flagged with confirmed OFAC SDN match. Transaction placed on hold pending legal review and potential special authorization from DDTC. PEP connection requires heightened due diligence.',
    rpsResult: 'Match Found',
    provisoCompliance: 'N/A',
    decisionDate: '2026-02-02',
    decidedBy: 'Jennifer Walsh (Compliance Manager)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-02T11:45:00Z',
        field: 'Screening Status',
        value: 'HOLD - COMPLIANCE_REVIEW'
      },
      {
        system: 'Teamcenter',
        status: 'Pending',
        pushedDate: null,
        field: 'Authorization Status',
        value: 'PENDING_LEGAL_REVIEW'
      },
      {
        system: 'Oracle SCM',
        status: 'N/A',
        pushedDate: null,
        field: null,
        value: null
      }
    ]
  },
  {
    decisionId: 'DEC-004',
    caseId: 'CASE-025',
    exportId: null,
    transactionRef: null,
    type: 'Party Onboarding',
    parties: [
      { partyId: 'PTY-018', role: 'Intermediary', screeningStatus: 'Match' }
    ],
    classification: {
      jurisdiction: 'EAR',
      category: null,
      eccn: null
    },
    authorization: {
      type: null,
      number: null,
      status: 'N/A',
      exemptionBasis: null
    },
    decision: 'BLOCKED',
    decisionBasis: 'Swiss logistics intermediary TechTrade Logistics AG confirmed on BIS Denied Persons List and OFAC adverse media reports. Entity is prohibited from receiving U.S. defense items and technical data. Transaction cannot proceed.',
    rpsResult: 'Match Found',
    provisoCompliance: 'Non-Compliant',
    decisionDate: '2026-02-04',
    decidedBy: 'Jennifer Walsh (Compliance Manager)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-04T10:12:00Z',
        field: 'Screening Status',
        value: 'BLOCKED - DPL_MATCH'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-04T10:13:30Z',
        field: 'Compliance Hold',
        value: 'BLOCKED_PROHIBITED_PARTY'
      },
      {
        system: 'Oracle SCM',
        status: 'Pushed',
        pushedDate: '2026-02-04T10:14:45Z',
        field: 'Transaction Status',
        value: 'CANCELLED'
      }
    ]
  },
  {
    decisionId: 'DEC-005',
    caseId: 'CASE-026',
    exportId: null,
    transactionRef: null,
    type: 'Deemed Export',
    parties: [
      { partyId: 'PTY-019', role: 'Consignee', screeningStatus: 'Match' }
    ],
    classification: {
      jurisdiction: 'EAR',
      category: '3D001',
      eccn: null
    },
    authorization: {
      type: null,
      number: null,
      status: 'N/A',
      exemptionBasis: null
    },
    decision: 'BLOCKED',
    decisionBasis: 'Hong Kong intermediary Global Trade Solutions Inc confirmed OFAC SDN designee with direct government links. Entity operates as front for sanctioned activities. Transaction violates 50 USC § 1705(b). No license exception available.',
    rpsResult: 'Match Found',
    provisoCompliance: 'Non-Compliant',
    decisionDate: '2026-02-06',
    decidedBy: 'Jennifer Walsh (Compliance Manager)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-06T08:30:00Z',
        field: 'Screening Status',
        value: 'BLOCKED - OFAC_SDN'
      },
      {
        system: 'Teamcenter',
        status: 'Failed',
        pushedDate: '2026-02-06T08:31:15Z',
        field: 'ECI Attributes',
        value: 'Error: System unavailable'
      },
      {
        system: 'Oracle SCM',
        status: 'Pending Retry',
        pushedDate: null,
        field: 'Compliance Block',
        value: 'PENDING'
      }
    ]
  },
  {
    decisionId: 'DEC-006',
    caseId: 'CASE-024',
    exportId: null,
    transactionRef: null,
    type: 'Technical Data Transfer',
    parties: [
      { partyId: 'PTY-017', role: 'Supplier', screeningStatus: 'Match' }
    ],
    classification: {
      jurisdiction: 'EAR',
      category: '3A001',
      eccn: null
    },
    authorization: {
      type: null,
      number: null,
      status: 'N/A',
      exemptionBasis: null
    },
    decision: 'BLOCKED',
    decisionBasis: 'German optical manufacturer Precision Optics Manufacturing GmbH listed on BIS Entity List for proliferation of semiconductor manufacturing equipment. Transfer of technical specifications prohibited.',
    rpsResult: 'Match Found',
    provisoCompliance: 'Non-Compliant',
    decisionDate: '2026-02-05',
    decidedBy: 'Robert Hayes (Trade Compliance Officer)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-05T14:20:00Z',
        field: 'Screening Status',
        value: 'BLOCKED - BIS_ENTITY_LIST'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-05T14:21:30Z',
        field: 'ECI Attributes',
        value: 'RESTRICTED_TO_US_PERSONS'
      }
    ]
  },
  {
    decisionId: 'DEC-007',
    caseId: 'CASE-005',
    exportId: null,
    transactionRef: null,
    type: 'Pre-Shipment Check',
    parties: [
      { partyId: 'PTY-003', role: 'Supplier', screeningStatus: 'Clear' }
    ],
    classification: {
      jurisdiction: 'ITAR',
      category: 'XI(a)(2)',
      eccn: null
    },
    authorization: {
      type: 'DSP-5',
      number: 'DSP-5-2024-00189',
      status: 'Active',
      exemptionBasis: null
    },
    decision: 'CLEARED',
    decisionBasis: 'Italian Leonardo DRS cleared through screening. License DSP-5-2024-00189 active. Recipient is NATO-certified defense contractor.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-02-03',
    decidedBy: 'SYSTEM_AUTO',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-03T16:45:00Z',
        field: 'Screening Status',
        value: 'CLEARED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-03T16:46:15Z',
        field: 'Authorization Status',
        value: 'DSP-5-2024-00189'
      },
      {
        system: 'Oracle SCM',
        status: 'Pushed',
        pushedDate: '2026-02-03T16:47:30Z',
        field: 'Compliance Clearance',
        value: 'APPROVED'
      }
    ]
  },
  {
    decisionId: 'DEC-008',
    caseId: 'CASE-009',
    exportId: null,
    transactionRef: null,
    type: 'License Application',
    parties: [
      { partyId: 'PTY-005', role: 'End-User', screeningStatus: 'Potential Match' }
    ],
    classification: {
      jurisdiction: 'EAR',
      category: '3D001',
      eccn: null
    },
    authorization: {
      type: 'License',
      number: null,
      status: 'Pending',
      exemptionBasis: null
    },
    decision: 'REVIEW_REQUIRED',
    decisionBasis: 'South Korean Hanwha Defense fuzzy match on Military End-User List. Heightened due diligence required. Pending legal review to determine if military end-user license exception (MELUE) applies or if license amendment needed.',
    rpsResult: 'Pending',
    provisoCompliance: 'N/A',
    decisionDate: '2026-02-04',
    decidedBy: 'Robert Hayes (Trade Compliance Officer)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-04T13:30:00Z',
        field: 'Screening Status',
        value: 'REVIEW_REQUIRED'
      },
      {
        system: 'Teamcenter',
        status: 'Pending',
        pushedDate: null,
        field: 'Classification',
        value: 'PENDING_MELUE_DETERMINATION'
      }
    ]
  },
  {
    decisionId: 'DEC-009',
    caseId: 'CASE-023',
    exportId: null,
    transactionRef: null,
    type: 'Pre-Shipment Check',
    parties: [
      { partyId: 'PTY-016', role: 'Consignee', screeningStatus: 'Potential Match' }
    ],
    classification: {
      jurisdiction: 'EAR',
      category: '3E991',
      eccn: null
    },
    authorization: {
      type: 'License Exception',
      number: 'ENC',
      status: 'Active',
      exemptionBasis: '740.17(a)(1)'
    },
    decision: 'CLEARED',
    decisionBasis: 'UK Advanced Propulsion Ltd fuzzy match on unverified list resolved as false positive. Background investigation confirms clean entity. License exception ENC available for encryption items. Transaction cleared with standard encryption conditions.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-02-04',
    decidedBy: 'Jennifer Walsh (Compliance Manager)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-04T15:22:00Z',
        field: 'Screening Status',
        value: 'CLEARED_FALSE_POSITIVE_DISPOSED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-04T15:23:30Z',
        field: 'Authorization Status',
        value: 'ENC_740.17(a)(1)'
      },
      {
        system: 'Oracle SCM',
        status: 'Pushed',
        pushedDate: '2026-02-04T15:24:45Z',
        field: 'Compliance Clearance',
        value: 'APPROVED'
      }
    ]
  },
  {
    decisionId: 'DEC-010',
    caseId: 'CASE-027',
    exportId: null,
    transactionRef: null,
    type: 'Technical Data Transfer',
    parties: [
      { partyId: 'PTY-021', role: 'End-User', screeningStatus: 'Potential Match' }
    ],
    classification: {
      jurisdiction: 'ITAR',
      category: 'XIV(g)(1)',
      eccn: null
    },
    authorization: {
      type: 'DSP-5',
      number: null,
      status: 'Pending',
      exemptionBasis: null
    },
    decision: 'REVIEW_REQUIRED',
    decisionBasis: 'UAE Advanced Electronic Systems PEP connection flagged by Dow Jones. Company owned by government-connected individual. Transaction requires senior compliance review and possible DDTC license request.',
    rpsResult: 'Pending',
    provisoCompliance: 'N/A',
    decisionDate: '2026-02-05',
    decidedBy: 'Robert Hayes (Trade Compliance Officer)',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-05T10:15:00Z',
        field: 'Screening Status',
        value: 'REVIEW_REQUIRED - PEP_CONCERN'
      },
      {
        system: 'Teamcenter',
        status: 'Pending',
        pushedDate: null,
        field: 'Classification',
        value: 'PENDING_PEP_MITIGATION'
      }
    ]
  },
  {
    decisionId: 'DEC-011',
    caseId: 'CASE-012',
    exportId: null,
    transactionRef: null,
    type: 'Pre-Shipment Check',
    parties: [
      { partyId: 'PTY-009', role: 'Customer', screeningStatus: 'Clear' }
    ],
    classification: {
      jurisdiction: 'ITAR',
      category: 'XI(a)(3)',
      eccn: null
    },
    authorization: {
      type: 'DSP-5',
      number: 'DSP-5-2024-00201',
      status: 'Active',
      exemptionBasis: null
    },
    decision: 'CLEARED',
    decisionBasis: 'Raytheon Technologies cleared. License DSP-5-2024-00201 active and valid.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-02-05',
    decidedBy: 'SYSTEM_AUTO',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-05T09:00:00Z',
        field: 'Screening Status',
        value: 'CLEARED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-05T09:01:20Z',
        field: 'Authorization Status',
        value: 'DSP-5-2024-00201'
      },
      {
        system: 'Oracle SCM',
        status: 'Pushed',
        pushedDate: '2026-02-05T09:02:40Z',
        field: 'Compliance Clearance',
        value: 'APPROVED'
      }
    ]
  },
  {
    decisionId: 'DEC-012',
    caseId: 'CASE-013',
    exportId: null,
    transactionRef: null,
    type: 'Pre-Shipment Check',
    parties: [
      { partyId: 'PTY-009', role: 'Supplier', screeningStatus: 'Clear' }
    ],
    classification: {
      jurisdiction: 'EAR',
      category: '3A001',
      eccn: null
    },
    authorization: {
      type: 'License Exception',
      number: null,
      status: 'Active',
      exemptionBasis: '740.20(a)(1)'
    },
    decision: 'CLEARED',
    decisionBasis: 'Raytheon as supplier cleared. License exception available for controlled items.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-02-04',
    decidedBy: 'SYSTEM_AUTO',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-04T11:30:00Z',
        field: 'Screening Status',
        value: 'CLEARED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-04T11:31:15Z',
        field: 'Authorization Status',
        value: 'EXC_740.20(a)(1)'
      }
    ]
  },
  {
    decisionId: 'DEC-013',
    caseId: 'CASE-014',
    exportId: null,
    transactionRef: null,
    type: 'License Application',
    parties: [
      { partyId: 'PTY-010', role: 'Customer', screeningStatus: 'Clear' }
    ],
    classification: {
      jurisdiction: 'ITAR',
      category: 'XI(a)(1)',
      eccn: null
    },
    authorization: {
      type: 'DSP-5',
      number: 'DSP-5-2024-00215',
      status: 'Active',
      exemptionBasis: null
    },
    decision: 'CLEARED',
    decisionBasis: 'Lockheed Martin Corporation cleared. Major U.S. defense contractor.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-02-04',
    decidedBy: 'SYSTEM_AUTO',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-04T07:45:00Z',
        field: 'Screening Status',
        value: 'CLEARED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-04T07:46:30Z',
        field: 'Authorization Status',
        value: 'DSP-5-2024-00215'
      },
      {
        system: 'Oracle SCM',
        status: 'Pushed',
        pushedDate: '2026-02-04T07:47:50Z',
        field: 'Compliance Clearance',
        value: 'APPROVED'
      }
    ]
  },
  {
    decisionId: 'DEC-014',
    caseId: 'CASE-015',
    exportId: null,
    transactionRef: null,
    type: 'Technical Data Transfer',
    parties: [
      { partyId: 'PTY-010', role: 'Supplier', screeningStatus: 'Clear' }
    ],
    classification: {
      jurisdiction: 'ITAR',
      category: 'XIV(g)(2)',
      eccn: null
    },
    authorization: {
      type: 'Exemption',
      number: null,
      status: 'Active',
      exemptionBasis: '125.4(b)(1)'
    },
    decision: 'CLEARED',
    decisionBasis: 'Lockheed Martin cleared under technical data exemption 125.4(b)(1) for intra-company transfers.',
    rpsResult: 'All Clear',
    provisoCompliance: 'Compliant',
    decisionDate: '2026-02-03',
    decidedBy: 'SYSTEM_AUTO',
    returnFlow: [
      {
        system: 'Jira',
        status: 'Pushed',
        pushedDate: '2026-02-03T08:20:00Z',
        field: 'Screening Status',
        value: 'CLEARED'
      },
      {
        system: 'Teamcenter',
        status: 'Pushed',
        pushedDate: '2026-02-03T08:21:45Z',
        field: 'Authorization Status',
        value: 'EXM_125.4(b)(1)'
      }
    ]
  }
];

// ==================== RETURN FLOW LOG ====================
const returnFlowLog = [
  {
    returnId: 'RFL-001',
    decisionId: 'DEC-001',
    targetSystem: 'Jira',
    targetRef: 'TRAD-1005',
    fieldUpdated: 'Screening Status',
    valuePushed: 'CLEARED',
    pushDate: '2026-02-01T14:23:00Z',
    pushStatus: 'Success',
    responseDetails: 'Status updated successfully. Custom field RPS_Status updated.'
  },
  {
    returnId: 'RFL-002',
    decisionId: 'DEC-001',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-DWG-0042',
    fieldUpdated: 'Authorization Status',
    valuePushed: 'DSP-5-2024-00147',
    pushDate: '2026-02-01T14:24:15Z',
    pushStatus: 'Success',
    responseDetails: 'Drawing attributes updated via Teamcenter REST API. Authorization field linked.'
  },
  {
    returnId: 'RFL-003',
    decisionId: 'DEC-001',
    targetSystem: 'Oracle SCM',
    targetRef: 'ORA-SO-28841',
    fieldUpdated: 'Compliance Clearance',
    valuePushed: 'APPROVED',
    pushDate: '2026-02-01T14:25:30Z',
    pushStatus: 'Success',
    responseDetails: 'Purchase order compliance status set to APPROVED. Hold released.'
  },
  {
    returnId: 'RFL-004',
    decisionId: 'DEC-002',
    targetSystem: 'Jira',
    targetRef: 'TRAD-0987',
    fieldUpdated: 'Screening Status',
    valuePushed: 'CLEARED',
    pushDate: '2026-01-28T09:15:00Z',
    pushStatus: 'Success',
    responseDetails: 'License application case status updated.'
  },
  {
    returnId: 'RFL-005',
    decisionId: 'DEC-002',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-ASM-0156',
    fieldUpdated: 'Authorization Status',
    valuePushed: 'EAR-2024-01234',
    pushDate: '2026-01-28T09:16:45Z',
    pushStatus: 'Success',
    responseDetails: 'Assembly attributes updated with BIS license reference.'
  },
  {
    returnId: 'RFL-006',
    decisionId: 'DEC-003',
    targetSystem: 'Jira',
    targetRef: 'TRAD-1047',
    fieldUpdated: 'Screening Status',
    valuePushed: 'HOLD - COMPLIANCE_REVIEW',
    pushDate: '2026-02-02T11:45:00Z',
    pushStatus: 'Success',
    responseDetails: 'Case placed on hold. Escalated to legal review queue.'
  },
  {
    returnId: 'RFL-007',
    decisionId: 'DEC-003',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-DWG-0188',
    fieldUpdated: 'Authorization Status',
    valuePushed: 'PENDING_LEGAL_REVIEW',
    pushDate: '2026-02-02T11:47:30Z',
    pushStatus: 'Pending',
    responseDetails: 'Update queued. Awaiting Teamcenter server acknowledgment.'
  },
  {
    returnId: 'RFL-008',
    decisionId: 'DEC-004',
    targetSystem: 'Jira',
    targetRef: 'TRAD-1042',
    fieldUpdated: 'Screening Status',
    valuePushed: 'BLOCKED - DPL_MATCH',
    pushDate: '2026-02-04T10:12:00Z',
    pushStatus: 'Success',
    responseDetails: 'Party blocked. Issue marked as cannot proceed. Audit logged.'
  },
  {
    returnId: 'RFL-009',
    decisionId: 'DEC-004',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-DWG-0256',
    fieldUpdated: 'Compliance Hold',
    valuePushed: 'BLOCKED_PROHIBITED_PARTY',
    pushDate: '2026-02-04T10:13:30Z',
    pushStatus: 'Success',
    responseDetails: 'Drawing locked. Compliance attribute set to prohibited party status.'
  },
  {
    returnId: 'RFL-010',
    decisionId: 'DEC-004',
    targetSystem: 'Oracle SCM',
    targetRef: 'ORA-SO-29103',
    fieldUpdated: 'Transaction Status',
    valuePushed: 'CANCELLED',
    pushDate: '2026-02-04T10:14:45Z',
    pushStatus: 'Success',
    responseDetails: 'Sales order cancelled. Customer notified via system.'
  },
  {
    returnId: 'RFL-011',
    decisionId: 'DEC-005',
    targetSystem: 'Jira',
    targetRef: 'TRAD-1051',
    fieldUpdated: 'Screening Status',
    valuePushed: 'BLOCKED - OFAC_SDN',
    pushDate: '2026-02-06T08:30:00Z',
    pushStatus: 'Success',
    responseDetails: 'OFAC match confirmed. Transaction blocked immediately.'
  },
  {
    returnId: 'RFL-012',
    decisionId: 'DEC-005',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-DWG-0301',
    fieldUpdated: 'ECI Attributes',
    valuePushed: 'Error: System unavailable',
    pushDate: '2026-02-06T08:31:15Z',
    pushStatus: 'Failed',
    responseDetails: 'Teamcenter API returned 503 Service Unavailable. Retry scheduled for 2026-02-06T10:00:00Z.'
  },
  {
    returnId: 'RFL-013',
    decisionId: 'DEC-005',
    targetSystem: 'Oracle SCM',
    targetRef: 'ORA-SO-29156',
    fieldUpdated: 'Compliance Block',
    valuePushed: 'PENDING',
    pushDate: null,
    pushStatus: 'Pending Retry',
    responseDetails: 'Awaiting successful Teamcenter push before Oracle update.'
  },
  {
    returnId: 'RFL-014',
    decisionId: 'DEC-006',
    targetSystem: 'Jira',
    targetRef: 'TRAD-1038',
    fieldUpdated: 'Screening Status',
    valuePushed: 'BLOCKED - BIS_ENTITY_LIST',
    pushDate: '2026-02-05T14:20:00Z',
    pushStatus: 'Success',
    responseDetails: 'BIS entity list match. Transfer prohibited.'
  },
  {
    returnId: 'RFL-015',
    decisionId: 'DEC-006',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-DWG-0267',
    fieldUpdated: 'ECI Attributes',
    valuePushed: 'RESTRICTED_TO_US_PERSONS',
    pushDate: '2026-02-05T14:21:30Z',
    pushStatus: 'Success',
    responseDetails: 'Drawing restrictions applied. Foreign access revoked.'
  },
  {
    returnId: 'RFL-016',
    decisionId: 'DEC-007',
    targetSystem: 'Jira',
    targetRef: 'TRAD-0999',
    fieldUpdated: 'Screening Status',
    valuePushed: 'CLEARED',
    pushDate: '2026-02-03T16:45:00Z',
    pushStatus: 'Success',
    responseDetails: 'Leonardo DRS cleared. License reference updated.'
  },
  {
    returnId: 'RFL-017',
    decisionId: 'DEC-007',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-DWG-0178',
    fieldUpdated: 'Authorization Status',
    valuePushed: 'DSP-5-2024-00189',
    pushDate: '2026-02-03T16:46:15Z',
    pushStatus: 'Success',
    responseDetails: 'Design attributes updated with DDTC approval number.'
  },
  {
    returnId: 'RFL-018',
    decisionId: 'DEC-007',
    targetSystem: 'Oracle SCM',
    targetRef: 'ORA-SO-28956',
    fieldUpdated: 'Compliance Clearance',
    valuePushed: 'APPROVED',
    pushDate: '2026-02-03T16:47:30Z',
    pushStatus: 'Success',
    responseDetails: 'Purchase order released for procurement.'
  },
  {
    returnId: 'RFL-019',
    decisionId: 'DEC-009',
    targetSystem: 'Jira',
    targetRef: 'TRAD-1031',
    fieldUpdated: 'Screening Status',
    valuePushed: 'CLEARED_FALSE_POSITIVE_DISPOSED',
    pushDate: '2026-02-04T15:22:00Z',
    pushStatus: 'Success',
    responseDetails: 'False positive disposition documented. Case cleared for shipment.'
  },
  {
    returnId: 'RFL-020',
    decisionId: 'DEC-009',
    targetSystem: 'Teamcenter',
    targetRef: 'TC-DWG-0212',
    fieldUpdated: 'Authorization Status',
    valuePushed: 'ENC_740.17(a)(1)',
    pushDate: '2026-02-04T15:23:30Z',
    pushStatus: 'Success',
    responseDetails: 'License exception reference added. Encryption restrictions noted.'
  },
  {
    returnId: 'RFL-021',
    decisionId: 'DEC-009',
    targetSystem: 'Oracle SCM',
    targetRef: 'ORA-SO-29002',
    fieldUpdated: 'Compliance Clearance',
    valuePushed: 'APPROVED',
    pushDate: '2026-02-04T15:24:45Z',
    pushStatus: 'Success',
    responseDetails: 'Order released with encryption conditions.'
  }
];

// ==================== CREATE SCREENING STORE ====================
const createScreeningStore = () => {
  let parties = [...partyRegistry];
  let screenings = [...screeningResults];
  let queue = [...screeningQueue];
  let decisions = [...complianceDecisions];
  let returns = [...returnFlowLog];
  let subscribers = [];

  const notify = () => {
    subscribers.forEach(cb => cb());
  };

  const subscribe = (callback) => {
    subscribers.push(callback);
    return () => {
      subscribers = subscribers.filter(cb => cb !== callback);
    };
  };

  const getState = () => ({
    parties,
    screenings,
    queue,
    decisions,
    returns
  });

  // ==================== HELPER FUNCTIONS ====================

  const getPartyById = (partyId) => {
    return parties.find(p => p.partyId === partyId);
  };

  const getScreeningResultsForParty = (partyId) => {
    return screenings.filter(s => s.partyId === partyId);
  };

  const getPartyRiskSummary = () => {
    const summary = {
      total: parties.length,
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
      byStatus: {
        clear: 0,
        match: 0,
        potentialMatch: 0,
        pending: 0,
        notScreened: 0
      }
    };

    parties.forEach(p => {
      switch (p.riskLevel) {
        case 'Critical':
          summary.critical++;
          break;
        case 'High':
          summary.high++;
          break;
        case 'Medium':
          summary.medium++;
          break;
        case 'Low':
          summary.low++;
          break;
      }

      switch (p.screeningStatus) {
        case 'Clear':
          summary.byStatus.clear++;
          break;
        case 'Match':
          summary.byStatus.match++;
          break;
        case 'Potential Match':
          summary.byStatus.potentialMatch++;
          break;
        case 'Pending':
          summary.byStatus.pending++;
          break;
        case 'Not Screened':
          summary.byStatus.notScreened++;
          break;
      }
    });

    return summary;
  };

  const getScreeningStats = () => {
    const stats = {
      totalScreened: screenings.length,
      matches: 0,
      falsePositives: 0,
      pending: 0,
      clear: 0,
      underReview: 0,
      clearRate: 0
    };

    screenings.forEach(s => {
      if (s.status === 'Confirmed Match') stats.matches++;
      else if (s.status === 'False Positive') stats.falsePositives++;
      else if (s.status === 'Pending') stats.pending++;
      else if (s.status === 'Clear') stats.clear++;
      else if (s.status === 'Under Review') stats.underReview++;
    });

    stats.clearRate = stats.totalScreened > 0 ? Math.round((stats.clear / stats.totalScreened) * 100) : 0;

    return stats;
  };

  const getDecisionsByStatus = () => {
    const summary = {
      cleared: 0,
      hold: 0,
      blocked: 0,
      reviewRequired: 0
    };

    decisions.forEach(d => {
      switch (d.decision) {
        case 'CLEARED':
          summary.cleared++;
          break;
        case 'HOLD':
          summary.hold++;
          break;
        case 'BLOCKED':
          summary.blocked++;
          break;
        case 'REVIEW_REQUIRED':
          summary.reviewRequired++;
          break;
      }
    });

    return summary;
  };

  const getReturnFlowStats = () => {
    const stats = {
      totalReturns: returns.length,
      bySystem: {
        jira: { success: 0, failed: 0, pending: 0 },
        teamcenter: { success: 0, failed: 0, pending: 0 },
        oracleSCM: { success: 0, failed: 0, pending: 0 }
      }
    };

    returns.forEach(r => {
      const systemKey = r.targetSystem.toLowerCase().replace(' ', '');
      const key = systemKey === 'oraclescm' ? 'oracleSCM' : systemKey;

      if (stats.bySystem[key]) {
        if (r.pushStatus === 'Success') stats.bySystem[key].success++;
        else if (r.pushStatus === 'Failed') stats.bySystem[key].failed++;
        else if (r.pushStatus === 'Pending Retry') stats.bySystem[key].pending++;
      }
    });

    return stats;
  };

  const getRecentActivity = (limit = 10) => {
    const activities = [];

    // Collect recent screening events
    screenings
      .filter(s => s.screenedDate)
      .forEach(s => {
        activities.push({
          type: 'SCREENING_COMPLETED',
          timestamp: s.screenedDate,
          partyId: s.partyId,
          provider: s.provider,
          status: s.status,
          details: `Screening completed by ${s.provider}: ${s.status}`
        });
      });

    // Collect recent decision events
    decisions.forEach(d => {
      activities.push({
        type: 'DECISION_MADE',
        timestamp: d.decisionDate,
        caseId: d.caseId,
        decision: d.decision,
        details: `Compliance decision: ${d.decision} for ${d.type}`
      });
    });

    // Collect recent return flow events
    returns
      .filter(r => r.pushDate)
      .forEach(r => {
        activities.push({
          type: 'RETURN_FLOW_PUSHED',
          timestamp: r.pushDate,
          targetSystem: r.targetSystem,
          targetRef: r.targetRef,
          status: r.pushStatus,
          details: `Pushed to ${r.targetSystem}: ${r.fieldUpdated} = ${r.valuePushed}`
        });
      });

    // Sort by timestamp descending and return top N
    return activities
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  };

  return {
    getState,
    subscribe,
    getPartyById,
    getScreeningResultsForParty,
    getPartyRiskSummary,
    getScreeningStats,
    getDecisionsByStatus,
    getReturnFlowStats,
    getRecentActivity
  };
};

// Create global instance
window.ScreeningStore = createScreeningStore();
