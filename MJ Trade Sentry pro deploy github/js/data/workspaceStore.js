// Workspace State Management
// Manages Cases, Drafts, Tasks, and Audit Log
// DEMO ONLY - MOCK DATA - NOT FOR OPERATIONAL USE

// ==================== TYPE DEFINITIONS (for reference) ====================
/*
JiraIssue: defined in jiraIssues.js

Case: {
  caseId: string,
  jiraKey: string,
  jiraUrlPlaceholder: string,
  status: 'New' | 'Info Needed' | 'In Triage' | 'Drafting' | 'EO Review' | 'Submitted' | 'Approved' | 'Denied' | 'Operationalized' | 'Closed',
  owner: string | null,
  createdAt: string,
  updatedAt: string,
  requestType: 'PHYSICAL' | 'TECH_DATA' | 'DEFENSE_SERVICE' | 'MIXED',
  targetAuth: 'DSP5' | 'DSP73' | 'TAA' | 'MLA' | 'UNKNOWN',
  neededBy: string,
  urgency: 'NORMAL' | 'HIGH',
  parties: {
    exporter: { name, address },
    consignee: { name, country } | null,
    endUser: { name, country, type },
    intermediaries: []
  },
  countries: string[],
  items: [{ partNumber, descriptionGeneric }],
  valueEstimateUsd: number | null,
  completeness: { score: number, missingFields: MissingField[] },
  provenance: [{ caseFieldPath, source: 'JIRA'|'MANUAL'|'DERIVED', sourceField? }],
  sourceIssue: JiraIssue (reference)
}

DraftApplication: {
  draftId: string,
  caseId: string,
  draftType: 'DSP5_DRAFT' | 'AGREEMENT_DRAFT',
  status: 'IN_PROGRESS' | 'READY_FOR_EO' | 'READY_TO_SUBMIT',
  createdAt: string,
  updatedAt: string,
  fields: { ... },
  requiredChecklist: [{ id, label, done, ownerFunction }],
  provenance: [{ draftFieldPath, source, sourceField }],
  exports: { json: timestamp, manifest: timestamp }
}

Task: {
  taskId: string,
  caseId: string,
  ownerFunction: 'BD' | 'SUPPLY_CHAIN' | 'ENGINEERING',
  description: string,
  dueDate: string,
  status: 'Open' | 'Done',
  notes: string,
  createdAt: string,
  linkedJiraField: string | null
}

AuditEvent: {
  eventId: string,
  timestamp: string,
  actor: string,
  action: string,
  objectType: 'CASE' | 'DRAFT' | 'TASK' | 'EXPORT',
  objectId: string,
  summary: string
}
*/

// ==================== WORKSPACE STORE ====================
const createWorkspaceStore = () => {
  // State
  let cases = [];
  let drafts = [];
  let tasks = [];
  let auditLog = [];
  let listeners = [];

  // Current user (mock)
  const currentUser = "Sarah Chen";

  // Generate IDs
  const generateId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Notify listeners
  const notify = () => {
    listeners.forEach(listener => listener(getState()));
  };

  // Get current state
  const getState = () => ({
    cases: [...cases],
    drafts: [...drafts],
    tasks: [...tasks],
    auditLog: [...auditLog]
  });

  // Subscribe to changes
  const subscribe = (listener) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  };

  // ==================== COMPLETENESS SCORING ====================
  const calculateCompleteness = (caseData) => {
    let score = 100;
    const missingFields = [];

    // Check end user org (-15 points)
    if (!caseData.parties?.endUser?.name) {
      score -= 15;
      missingFields.push({ field: 'endUserOrg', label: 'End User Organization', ownerFunction: 'BD', points: 15 });
    }

    // Check countries (-10 points)
    if (!caseData.countries || caseData.countries.length === 0) {
      score -= 10;
      missingFields.push({ field: 'countries', label: 'Destination Countries', ownerFunction: 'BD', points: 10 });
    }

    // Check needed-by date (-10 points)
    if (!caseData.neededBy) {
      score -= 10;
      missingFields.push({ field: 'neededBy', label: 'Required By Date', ownerFunction: 'BD', points: 10 });
    }

    // Check items (-15 points)
    if (!caseData.items || caseData.items.length === 0) {
      score -= 15;
      missingFields.push({ field: 'items', label: 'Item Descriptions / Part Numbers', ownerFunction: 'ENGINEERING', points: 15 });
    }

    // Check value estimate (-5 points, optional but helpful)
    if (!caseData.valueEstimateUsd) {
      score -= 5;
      missingFields.push({ field: 'valueEstimateUsd', label: 'Value Estimate (USD)', ownerFunction: 'SUPPLY_CHAIN', points: 5 });
    }

    // Check consignee for physical exports (-10 points)
    if ((caseData.requestType === 'PHYSICAL' || caseData.requestType === 'MIXED') && !caseData.parties?.consignee?.name) {
      score -= 10;
      missingFields.push({ field: 'consignee', label: 'Consignee Information', ownerFunction: 'SUPPLY_CHAIN', points: 10 });
    }

    // Check intermediaries documentation (-5 points)
    if (caseData.parties?.intermediaries?.length > 0) {
      // Has intermediaries, check if they're documented
      const hasUndocumented = caseData.parties.intermediaries.some(i => typeof i === 'string');
      if (hasUndocumented) {
        score -= 5;
        missingFields.push({ field: 'intermediaries', label: 'Intermediary Details', ownerFunction: 'BD', points: 5 });
      }
    }

    // Check exporter info (-10 points)
    if (!caseData.parties?.exporter?.address) {
      score -= 10;
      missingFields.push({ field: 'exporterAddress', label: 'Exporter Address', ownerFunction: 'BD', points: 10 });
    }

    // Check target authorization (-10 points if unknown)
    if (caseData.targetAuth === 'UNKNOWN') {
      score -= 10;
      missingFields.push({ field: 'targetAuth', label: 'Authorization Type Determination', ownerFunction: 'BD', points: 10 });
    }

    return {
      score: Math.max(0, score),
      missingFields
    };
  };

  // ==================== TRANSFORM JIRA TO CASE ====================
  const transformIssueToCase = (issue) => {
    const caseId = generateId('CASE');
    const cf = issue.customFields;

    const caseData = {
      caseId,
      jiraKey: issue.key,
      jiraId: issue.id,
      jiraUrlPlaceholder: `https://jira.example.com/browse/${issue.key}`,
      status: issue.status,
      owner: issue.assignee,
      createdAt: issue.createdAt,
      updatedAt: new Date().toISOString(),
      requestType: cf.requestType,
      targetAuth: cf.targetAuth,
      neededBy: cf.neededBy,
      urgency: cf.urgency,
      parties: {
        exporter: {
          name: "Apex Defense Systems, Inc.", // Default - would come from org settings
          address: "4500 Technology Drive, Huntsville, AL 35816"
        },
        consignee: cf.consigneeOrg ? { name: cf.consigneeOrg, country: cf.destinationCountries[0] } : null,
        endUser: {
          name: cf.endUserOrg,
          country: cf.destinationCountries[0],
          type: "Primary"
        },
        intermediaries: cf.intermediaries || []
      },
      countries: cf.destinationCountries,
      items: cf.itemRefs,
      valueEstimateUsd: cf.valueEstimateUsd,
      summary: issue.summary,
      description: issue.description,
      sourceIssue: issue,
      provenance: [
        { caseFieldPath: 'summary', source: 'JIRA', sourceField: 'summary' },
        { caseFieldPath: 'description', source: 'JIRA', sourceField: 'description' },
        { caseFieldPath: 'status', source: 'JIRA', sourceField: 'status' },
        { caseFieldPath: 'requestType', source: 'JIRA', sourceField: 'customFields.requestType' },
        { caseFieldPath: 'targetAuth', source: 'JIRA', sourceField: 'customFields.targetAuth' },
        { caseFieldPath: 'neededBy', source: 'JIRA', sourceField: 'customFields.neededBy' },
        { caseFieldPath: 'urgency', source: 'JIRA', sourceField: 'customFields.urgency' },
        { caseFieldPath: 'countries', source: 'JIRA', sourceField: 'customFields.destinationCountries' },
        { caseFieldPath: 'parties.endUser', source: 'JIRA', sourceField: 'customFields.endUserOrg' },
        { caseFieldPath: 'parties.consignee', source: 'JIRA', sourceField: 'customFields.consigneeOrg' },
        { caseFieldPath: 'items', source: 'JIRA', sourceField: 'customFields.itemRefs' },
        { caseFieldPath: 'valueEstimateUsd', source: 'JIRA', sourceField: 'customFields.valueEstimateUsd' },
        { caseFieldPath: 'parties.exporter', source: 'DERIVED', sourceField: 'organization_settings' }
      ]
    };

    // Calculate completeness
    caseData.completeness = calculateCompleteness(caseData);

    return caseData;
  };

  // ==================== ACTIONS ====================

  // Ingest all Jira issues
  const ingestJiraIssues = () => {
    if (!window.jiraIssues) {
      console.error('Jira issues not loaded');
      return;
    }

    const newCases = window.jiraIssues.map(issue => transformIssueToCase(issue));
    cases = newCases;

    // Log audit event
    appendAuditEvent({
      actor: 'System',
      action: 'BULK_INGEST',
      objectType: 'CASE',
      objectId: 'ALL',
      summary: `Ingested ${newCases.length} cases from Jira`
    });

    notify();
  };

  // Assign case to owner
  const assignCase = (caseId, owner) => {
    cases = cases.map(c => {
      if (c.caseId === caseId) {
        return { ...c, owner, updatedAt: new Date().toISOString() };
      }
      return c;
    });

    appendAuditEvent({
      actor: currentUser,
      action: 'ASSIGN',
      objectType: 'CASE',
      objectId: caseId,
      summary: `Case assigned to ${owner}`
    });

    notify();
  };

  // Update case status
  const updateCaseStatus = (caseId, status) => {
    cases = cases.map(c => {
      if (c.caseId === caseId) {
        return { ...c, status, updatedAt: new Date().toISOString() };
      }
      return c;
    });

    appendAuditEvent({
      actor: currentUser,
      action: 'STATUS_CHANGE',
      objectType: 'CASE',
      objectId: caseId,
      summary: `Status changed to ${status}`
    });

    notify();
  };

  // Request info (creates tasks)
  const requestInfo = (caseId, missingFields) => {
    const newTasks = missingFields.map(field => ({
      taskId: generateId('TASK'),
      caseId,
      ownerFunction: field.ownerFunction,
      description: `Provide: ${field.label}`,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
      status: 'Open',
      notes: '',
      createdAt: new Date().toISOString(),
      linkedJiraField: field.field
    }));

    tasks = [...tasks, ...newTasks];

    // Update case status
    updateCaseStatus(caseId, 'Info Needed');

    appendAuditEvent({
      actor: currentUser,
      action: 'REQUEST_INFO',
      objectType: 'CASE',
      objectId: caseId,
      summary: `Requested ${missingFields.length} items: ${missingFields.map(f => f.label).join(', ')}`
    });

    notify();
  };

  // Generate draft
  const generateDraft = (caseId, draftType) => {
    const caseData = cases.find(c => c.caseId === caseId);
    if (!caseData) return null;

    const draftId = generateId('DRAFT');
    const now = new Date().toISOString();

    let fields = {};
    let requiredChecklist = [];
    let provenance = [];

    if (draftType === 'DSP5_DRAFT') {
      fields = {
        // Parties & Addresses
        applicantName: caseData.parties.exporter.name,
        applicantAddress: caseData.parties.exporter.address,
        consigneeName: caseData.parties.consignee?.name || '',
        consigneeAddress: '',
        consigneeCountry: caseData.parties.consignee?.country || caseData.countries[0],
        endUserName: caseData.parties.endUser.name,
        endUserCountry: caseData.parties.endUser.country,
        // Items
        items: caseData.items.map(item => ({
          partNumber: item.partNumber,
          description: item.descriptionGeneric,
          quantity: '',
          value: '',
          usmlCategory: ''
        })),
        // Value/Quantity
        totalValue: caseData.valueEstimateUsd || '',
        // End Use
        endUseStatement: `Items to be used by ${caseData.parties.endUser.name} for ${caseData.summary}`,
        // Logistics
        portOfExport: '',
        portOfEntry: '',
        shippingMethod: ''
      };

      requiredChecklist = [
        { id: 'applicant', label: 'Applicant Information', done: true, ownerFunction: 'BD' },
        { id: 'consignee', label: 'Consignee Information', done: !!caseData.parties.consignee, ownerFunction: 'SUPPLY_CHAIN' },
        { id: 'enduser', label: 'End User Information', done: true, ownerFunction: 'BD' },
        { id: 'items', label: 'Item Descriptions & USML Categories', done: false, ownerFunction: 'ENGINEERING' },
        { id: 'quantities', label: 'Quantities & Values', done: false, ownerFunction: 'SUPPLY_CHAIN' },
        { id: 'enduse', label: 'End Use Statement', done: true, ownerFunction: 'BD' },
        { id: 'euc', label: 'End User Certificate Attached', done: false, ownerFunction: 'BD' },
        { id: 'logistics', label: 'Logistics Information', done: false, ownerFunction: 'SUPPLY_CHAIN' }
      ];

      provenance = [
        { draftFieldPath: 'applicantName', source: 'DERIVED', sourceField: 'organization_settings' },
        { draftFieldPath: 'applicantAddress', source: 'DERIVED', sourceField: 'organization_settings' },
        { draftFieldPath: 'consigneeName', source: 'JIRA', sourceField: 'customFields.consigneeOrg' },
        { draftFieldPath: 'endUserName', source: 'JIRA', sourceField: 'customFields.endUserOrg' },
        { draftFieldPath: 'endUserCountry', source: 'JIRA', sourceField: 'customFields.destinationCountries' },
        { draftFieldPath: 'items', source: 'JIRA', sourceField: 'customFields.itemRefs' },
        { draftFieldPath: 'totalValue', source: 'JIRA', sourceField: 'customFields.valueEstimateUsd' },
        { draftFieldPath: 'endUseStatement', source: 'DERIVED', sourceField: 'case.summary + parties' }
      ];
    } else if (draftType === 'AGREEMENT_DRAFT') {
      fields = {
        // Transaction Summary
        transactionSummary: caseData.description,
        agreementType: caseData.targetAuth === 'TAA' ? 'Technical Assistance Agreement' : 'Manufacturing License Agreement',
        effectiveDate: '',
        expirationDate: '',
        // Parties & Countries
        usParty: caseData.parties.exporter.name,
        foreignParties: [caseData.parties.endUser.name],
        authorizedCountries: caseData.countries,
        // Scope
        authorizedActivities: caseData.requestType === 'TECH_DATA' ? ['Technical Data Transfer'] :
                             caseData.requestType === 'DEFENSE_SERVICE' ? ['Defense Services'] :
                             ['Export', 'Technical Data Transfer'],
        scopeDescription: '',
        // Attachments
        attachmentsManifest: [
          { name: 'Scope of Work', required: true, attached: false },
          { name: 'Foreign Party Certification', required: true, attached: false },
          { name: 'Technology Control Plan', required: caseData.requestType === 'TECH_DATA', attached: false }
        ]
      };

      requiredChecklist = [
        { id: 'summary', label: 'Transaction Summary', done: true, ownerFunction: 'BD' },
        { id: 'parties', label: 'All Parties Identified', done: true, ownerFunction: 'BD' },
        { id: 'countries', label: 'Authorized Countries Listed', done: true, ownerFunction: 'BD' },
        { id: 'scope', label: 'Scope of Activities Defined', done: false, ownerFunction: 'ENGINEERING' },
        { id: 'dates', label: 'Agreement Dates Set', done: false, ownerFunction: 'BD' },
        { id: 'sow', label: 'Statement of Work Attached', done: false, ownerFunction: 'ENGINEERING' },
        { id: 'foreigncert', label: 'Foreign Party Certification', done: false, ownerFunction: 'BD' },
        { id: 'tcp', label: 'Technology Control Plan', done: false, ownerFunction: 'ENGINEERING' }
      ];

      provenance = [
        { draftFieldPath: 'transactionSummary', source: 'JIRA', sourceField: 'description' },
        { draftFieldPath: 'agreementType', source: 'DERIVED', sourceField: 'case.targetAuth' },
        { draftFieldPath: 'usParty', source: 'DERIVED', sourceField: 'organization_settings' },
        { draftFieldPath: 'foreignParties', source: 'JIRA', sourceField: 'customFields.endUserOrg' },
        { draftFieldPath: 'authorizedCountries', source: 'JIRA', sourceField: 'customFields.destinationCountries' },
        { draftFieldPath: 'authorizedActivities', source: 'DERIVED', sourceField: 'case.requestType' }
      ];
    }

    const draft = {
      draftId,
      caseId,
      draftType,
      status: 'IN_PROGRESS',
      createdAt: now,
      updatedAt: now,
      fields,
      requiredChecklist,
      provenance,
      exports: {}
    };

    drafts = [...drafts, draft];

    // Update case status
    updateCaseStatus(caseId, 'Drafting');

    appendAuditEvent({
      actor: currentUser,
      action: 'GENERATE_DRAFT',
      objectType: 'DRAFT',
      objectId: draftId,
      summary: `Generated ${draftType === 'DSP5_DRAFT' ? 'DSP-5' : 'Agreement'} draft for case ${caseData.jiraKey}`
    });

    notify();
    return draft;
  };

  // Update draft field
  const updateDraftField = (draftId, fieldPath, value) => {
    drafts = drafts.map(d => {
      if (d.draftId === draftId) {
        const newFields = { ...d.fields };
        // Handle nested paths
        const parts = fieldPath.split('.');
        let current = newFields;
        for (let i = 0; i < parts.length - 1; i++) {
          current = current[parts[i]];
        }
        current[parts[parts.length - 1]] = value;

        // Update provenance to mark as manual
        const existingProvIdx = d.provenance.findIndex(p => p.draftFieldPath === fieldPath);
        let newProvenance = [...d.provenance];
        if (existingProvIdx >= 0) {
          newProvenance[existingProvIdx] = { ...newProvenance[existingProvIdx], source: 'MANUAL' };
        } else {
          newProvenance.push({ draftFieldPath: fieldPath, source: 'MANUAL' });
        }

        return { ...d, fields: newFields, provenance: newProvenance, updatedAt: new Date().toISOString() };
      }
      return d;
    });
    notify();
  };

  // Toggle checklist item
  const toggleChecklistItem = (draftId, itemId) => {
    drafts = drafts.map(d => {
      if (d.draftId === draftId) {
        const newChecklist = d.requiredChecklist.map(item => {
          if (item.id === itemId) {
            return { ...item, done: !item.done };
          }
          return item;
        });
        return { ...d, requiredChecklist: newChecklist, updatedAt: new Date().toISOString() };
      }
      return d;
    });
    notify();
  };

  // Update draft status
  const updateDraftStatus = (draftId, status) => {
    drafts = drafts.map(d => {
      if (d.draftId === draftId) {
        return { ...d, status, updatedAt: new Date().toISOString() };
      }
      return d;
    });

    appendAuditEvent({
      actor: currentUser,
      action: 'DRAFT_STATUS_CHANGE',
      objectType: 'DRAFT',
      objectId: draftId,
      summary: `Draft status changed to ${status}`
    });

    notify();
  };

  // Export draft
  const exportDraft = (draftId, exportType) => {
    const draft = drafts.find(d => d.draftId === draftId);
    if (!draft) return null;

    const caseData = cases.find(c => c.caseId === draft.caseId);
    const now = new Date().toISOString();

    // Update export timestamp
    drafts = drafts.map(d => {
      if (d.draftId === draftId) {
        return { ...d, exports: { ...d.exports, [exportType]: now } };
      }
      return d;
    });

    appendAuditEvent({
      actor: currentUser,
      action: 'EXPORT',
      objectType: 'DRAFT',
      objectId: draftId,
      summary: `Exported ${exportType} for draft`
    });

    notify();

    if (exportType === 'json') {
      return {
        filename: `${caseData?.jiraKey || 'draft'}_${draft.draftType}_${Date.now()}.json`,
        content: JSON.stringify({ draft, case: caseData }, null, 2),
        mimeType: 'application/json'
      };
    } else if (exportType === 'manifest') {
      const manifestContent = generateManifest(draft, caseData);
      return {
        filename: `${caseData?.jiraKey || 'draft'}_submission_manifest_${Date.now()}.txt`,
        content: manifestContent,
        mimeType: 'text/plain'
      };
    }

    return null;
  };

  // Generate manifest content
  const generateManifest = (draft, caseData) => {
    const lines = [
      '================================================================================',
      '                    ITAR LICENSE APPLICATION SUBMISSION MANIFEST',
      '                         DEMO ONLY - MOCK DATA - NOT FOR OPERATIONAL USE',
      '================================================================================',
      '',
      `Generated: ${new Date().toLocaleString()}`,
      `Case Reference: ${caseData?.jiraKey || 'N/A'}`,
      `Draft Type: ${draft.draftType === 'DSP5_DRAFT' ? 'DSP-5 Export License' : 'Agreement (TAA/MLA)'}`,
      `Draft Status: ${draft.status}`,
      '',
      '--------------------------------------------------------------------------------',
      '                              REQUIRED DOCUMENTS',
      '--------------------------------------------------------------------------------',
      ''
    ];

    if (draft.draftType === 'DSP5_DRAFT') {
      lines.push(
        '[ ] DSP-5 Application Form (completed)',
        '    Filename: DSP5_application.pdf',
        '',
        '[ ] End User Certificate',
        '    Filename: EUC_[end_user_name]_[date].pdf',
        '',
        '[ ] Non-Transfer and Use Certificate (DSP-83)',
        '    Filename: DSP83_signed_[date].pdf',
        '',
        '[ ] Purchase Order / Contract',
        '    Filename: PO_[number].pdf',
        '',
        '[ ] Technical Specifications (sanitized)',
        '    Filename: tech_specs_[part_numbers].pdf',
        '',
        '[ ] Internal Approval Memo',
        '    Filename: internal_approval_[date].pdf'
      );
    } else {
      lines.push(
        '[ ] Agreement Document (unsigned)',
        '    Filename: agreement_draft_[version].pdf',
        '',
        '[ ] Statement of Work',
        '    Filename: SOW_[project_name].pdf',
        '',
        '[ ] Foreign Party Certifications',
        '    Filename: foreign_cert_[party_name].pdf',
        '',
        '[ ] Technology Control Plan',
        '    Filename: TCP_[project_name].pdf',
        '',
        '[ ] Corporate Organization Charts',
        '    Filename: org_chart_[party_name].pdf'
      );
    }

    lines.push(
      '',
      '--------------------------------------------------------------------------------',
      '                              CHECKLIST STATUS',
      '--------------------------------------------------------------------------------',
      ''
    );

    draft.requiredChecklist.forEach(item => {
      lines.push(`[${item.done ? 'X' : ' '}] ${item.label} (Owner: ${item.ownerFunction})`);
    });

    lines.push(
      '',
      '--------------------------------------------------------------------------------',
      '                              SUBMISSION NOTES',
      '--------------------------------------------------------------------------------',
      '',
      '1. Ensure all documents are in PDF format unless otherwise specified.',
      '2. All signatures must be original or certified digital signatures.',
      '3. Technical data must be sanitized per company procedures.',
      '4. Submit through DDTC D-Trade portal.',
      '',
      '================================================================================',
      '                              END OF MANIFEST',
      '================================================================================'
    );

    return lines.join('\n');
  };

  // Complete task
  const completeTask = (taskId) => {
    tasks = tasks.map(t => {
      if (t.taskId === taskId) {
        return { ...t, status: 'Done' };
      }
      return t;
    });

    appendAuditEvent({
      actor: currentUser,
      action: 'TASK_COMPLETE',
      objectType: 'TASK',
      objectId: taskId,
      summary: 'Task marked as complete'
    });

    notify();
  };

  // Simulate push to Jira
  const pushToJira = (caseId) => {
    appendAuditEvent({
      actor: currentUser,
      action: 'JIRA_SYNC',
      objectType: 'CASE',
      objectId: caseId,
      summary: 'Case updates pushed to Jira (simulated)'
    });

    notify();
    return true;
  };

  // Append audit event
  const appendAuditEvent = (eventData) => {
    const event = {
      eventId: generateId('AUDIT'),
      timestamp: new Date().toISOString(),
      ...eventData
    };
    auditLog = [...auditLog, event];
  };

  // Get case by ID
  const getCase = (caseId) => cases.find(c => c.caseId === caseId);

  // Get drafts for case
  const getDraftsForCase = (caseId) => drafts.filter(d => d.caseId === caseId);

  // Get tasks for case
  const getTasksForCase = (caseId) => tasks.filter(t => t.caseId === caseId);

  // Get audit events for case
  const getAuditForCase = (caseId) => auditLog.filter(e => e.objectId === caseId ||
    drafts.filter(d => d.caseId === caseId).some(d => d.draftId === e.objectId) ||
    tasks.filter(t => t.caseId === caseId).some(t => t.taskId === e.objectId)
  );

  // Initialize on load
  const initialize = () => {
    ingestJiraIssues();
  };

  return {
    getState,
    subscribe,
    initialize,
    ingestJiraIssues,
    transformIssueToCase,
    assignCase,
    updateCaseStatus,
    requestInfo,
    generateDraft,
    updateDraftField,
    toggleChecklistItem,
    updateDraftStatus,
    exportDraft,
    completeTask,
    pushToJira,
    appendAuditEvent,
    getCase,
    getDraftsForCase,
    getTasksForCase,
    getAuditForCase,
    currentUser
  };
};

// Create global instance
window.workspaceStore = createWorkspaceStore();
