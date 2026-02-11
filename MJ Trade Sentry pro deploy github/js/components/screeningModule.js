// ==================== SCREENING MODULE ====================
// Comprehensive RPS, Party Registry, Compliance Decision, and Return Flow Components
// Loaded via script tag, adds components to window.ScreeningComponents
// DEMO ONLY - MOCK DATA

(function() {
  const { useState, useEffect, useCallback, useMemo } = React;

  // ==================== UTILITY FUNCTIONS ====================

  const getRiskColor = (score) => {
    if (score <= 25) return 'bg-green-500';
    if (score <= 50) return 'bg-blue-500';
    if (score <= 75) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getRiskLevelColor = (level) => {
    switch (level) {
      case 'Critical': return 'bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-400';
      case 'High': return 'bg-orange-100 text-orange-900 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Medium': return 'bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-400';
      case 'Low': return 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getScreeningStatusColor = (status) => {
    switch (status) {
      case 'Clear': return 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-400';
      case 'Match': return 'bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-400';
      case 'Confirmed Match': return 'bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-400';
      case 'Potential Match': return 'bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-400';
      case 'Pending': return 'bg-blue-100 text-blue-900 dark:bg-blue-900/30 dark:text-blue-400';
      case 'False Positive': return 'bg-gray-100 text-gray-600 line-through dark:bg-gray-800 dark:text-gray-500';
      case 'Not Screened': return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
      default: return 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getDecisionColor = (decision) => {
    switch (decision) {
      case 'CLEARED': return 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-400';
      case 'BLOCKED': return 'bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-400';
      case 'HOLD': return 'bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-400';
      case 'REVIEW_REQUIRED': return 'bg-blue-100 text-blue-900 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getReturnStatusColor = (status) => {
    switch (status) {
      case 'Success': return 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-400';
      case 'Failed': return 'bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-400';
      case 'Pending': return 'bg-blue-100 text-blue-900 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Pending Retry': return 'bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-400';
      case 'Pushed': return 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // ==================== STAT CARD COMPONENT ====================

  const StatCard = ({ label, value, unit = '', icon: Icon = null, color = 'text-accent' }) => (
    <div className="bg-card rounded-card border border-border p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
            {label}
          </p>
          <p className={`text-[22px] font-bold mt-2 ${color}`}>
            {value}<span className="text-[14px] font-normal ml-1">{unit}</span>
          </p>
        </div>
        {Icon && <Icon className="w-6 h-6 text-muted-foreground opacity-40" />}
      </div>
    </div>
  );

  // ==================== SCREENING DASHBOARD ====================

  const ScreeningDashboard = () => {
    const [store, setStore] = useState(null);
    const [selectedTab, setSelectedTab] = useState('overview');

    useEffect(() => {
      if (window.ScreeningStore) {
        setStore(window.ScreeningStore.getState());
        const unsubscribe = window.ScreeningStore.subscribe(() => {
          setStore(window.ScreeningStore.getState());
        });
        return unsubscribe;
      }
    }, []);

    const stats = useMemo(() => {
      if (!store) return null;
      return window.ScreeningStore?.getScreeningStats();
    }, [store]);

    const riskSummary = useMemo(() => {
      if (!store) return null;
      return window.ScreeningStore?.getPartyRiskSummary();
    }, [store]);

    const recentActivity = useMemo(() => {
      if (!store) return null;
      return window.ScreeningStore?.getRecentActivity(10);
    }, [store]);

    if (!store || !stats || !riskSummary) {
      return <div className="p-6 text-muted-foreground">Loading...</div>;
    }

    const clearRate = stats.totalScreened > 0
      ? Math.round((stats.clear / stats.totalScreened) * 100)
      : 0;

    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-page-title">Restricted Party Screening</h1>
          <p className="text-muted-foreground text-[13px] mt-1">
            Overview of screening operations, provider status, and compliance decisions
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-6 gap-4">
          <StatCard label="Total Parties" value={riskSummary.total} color="text-foreground font-semibold" />
          <StatCard label="Screened" value={stats.totalScreened} color="text-accent" />
          <StatCard label="Matches Found" value={stats.matches} color="text-destructive" />
          <StatCard label="Clear Rate" value={clearRate} unit="%" color="text-success" />
          <StatCard label="Pending Review" value={stats.pending} color="text-warning" />
          <StatCard label="False Positives" value={stats.falsePositives} color="text-muted-foreground" />
        </div>

        {/* Provider Status Cards */}
        <div>
          <h2 className="text-section-head mb-4">Screening Providers</h2>
          <div className="grid grid-cols-2 gap-4">
            {/* Kreller */}
            <div className="bg-card rounded-card border border-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-semibold">Kreller</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-[12px] text-success font-medium">Connected</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-3">
                    Last sync: 2026-02-05 10:42 AM
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[12px] text-muted-foreground">Screenings</p>
                  <p className="text-[20px] font-bold text-accent">{store.screenings.filter(s => s.provider === 'Kreller').length}</p>
                </div>
              </div>
            </div>

            {/* Dow Jones */}
            <div className="bg-card rounded-card border border-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-semibold">Dow Jones</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-[12px] text-success font-medium">Connected</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-3">
                    Last sync: 2026-02-04 08:15 AM
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[12px] text-muted-foreground">Screenings</p>
                  <p className="text-[20px] font-bold text-accent">{store.screenings.filter(s => s.provider === 'Dow Jones').length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Distribution */}
        <div>
          <h2 className="text-section-head mb-4">Risk Distribution</h2>
          <div className="bg-card rounded-card border border-border p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1 max-w-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-muted-foreground font-medium">Low Risk</span>
                    <span className="text-[12px] font-semibold text-foreground">{riskSummary.low}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{width: `${(riskSummary.low / riskSummary.total) * 100}%`}}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 max-w-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-muted-foreground font-medium">Medium Risk</span>
                    <span className="text-[12px] font-semibold text-foreground">{riskSummary.medium}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{width: `${(riskSummary.medium / riskSummary.total) * 100}%`}}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 max-w-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-muted-foreground font-medium">High Risk</span>
                    <span className="text-[12px] font-semibold text-foreground">{riskSummary.high}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{width: `${(riskSummary.high / riskSummary.total) * 100}%`}}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 max-w-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-muted-foreground font-medium">Critical Risk</span>
                    <span className="text-[12px] font-semibold text-foreground">{riskSummary.critical}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-red-500" style={{width: `${(riskSummary.critical / riskSummary.total) * 100}%`}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-section-head mb-4">Recent Activity</h2>
          <div className="bg-card rounded-card border border-border divide-y divide-border">
            {recentActivity && recentActivity.length > 0 ? (
              recentActivity.map((activity, idx) => (
                <div key={idx} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-[13px] font-medium text-foreground">{activity.details}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[11px] text-muted-foreground">
                          {activity.type === 'SCREENING_COMPLETED' && `Provider: ${activity.provider}`}
                          {activity.type === 'DECISION_MADE' && `Case: ${activity.caseId}`}
                          {activity.type === 'RETURN_FLOW_PUSHED' && `System: ${activity.targetSystem}`}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-muted-foreground">{formatDate(activity.timestamp)}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 text-muted-foreground text-[13px]">No recent activity</div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-section-head mb-4">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-4">
            <button className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-6 py-3 rounded-card transition-colors text-[13px] font-medium">
              Run Batch Screen
            </button>
            <button className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-6 py-3 rounded-card transition-colors text-[13px] font-medium">
              Screen New Party
            </button>
            <button className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-6 py-3 rounded-card transition-colors text-[13px] font-medium">
              View Queue
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ==================== PARTY REGISTRY VIEW ====================

  const PartyRegistryView = () => {
    const [store, setStore] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCountry, setFilterCountry] = useState('');
    const [filterType, setFilterType] = useState('');
    const [filterRisk, setFilterRisk] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [expandedParty, setExpandedParty] = useState(null);
    const [showScreeningDetail, setShowScreeningDetail] = useState(null);

    useEffect(() => {
      if (window.ScreeningStore) {
        setStore(window.ScreeningStore.getState());
        const unsubscribe = window.ScreeningStore.subscribe(() => {
          setStore(window.ScreeningStore.getState());
        });
        return unsubscribe;
      }
    }, []);

    const filteredParties = useMemo(() => {
      if (!store) return [];
      return store.parties.filter(party => {
        const matchesSearch = party.legalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             party.aliases.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesCountry = !filterCountry || party.countryCode === filterCountry;
        const matchesType = !filterType || party.type === filterType;
        const matchesRisk = !filterRisk || party.riskLevel === filterRisk;
        const matchesStatus = !filterStatus || party.screeningStatus === filterStatus;

        return matchesSearch && matchesCountry && matchesType && matchesRisk && matchesStatus;
      });
    }, [store, searchTerm, filterCountry, filterType, filterRisk, filterStatus]);

    if (!store) {
      return <div className="p-6 text-muted-foreground">Loading...</div>;
    }

    const uniqueCountries = [...new Set(store.parties.map(p => p.countryCode))].sort();
    const uniqueTypes = [...new Set(store.parties.map(p => p.type))].sort();

    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-page-title">Party Registry</h1>
          <p className="text-muted-foreground text-[13px] mt-1">
            Centralized registry of all screened and monitored parties
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card rounded-card border border-border p-4 space-y-4">
          <input
            type="text"
            placeholder="Search by party name or alias..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-card bg-background text-foreground placeholder:text-muted-foreground text-[13px] focus:outline-none focus:ring-2 focus:ring-accent"
          />

          <div className="grid grid-cols-4 gap-4">
            <select
              value={filterCountry}
              onChange={(e) => setFilterCountry(e.target.value)}
              className="px-3 py-2 border border-border rounded-card bg-background text-foreground text-[13px] focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">All Countries</option>
              {uniqueCountries.map(code => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-border rounded-card bg-background text-foreground text-[13px] focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">All Types</option>
              {uniqueTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="px-3 py-2 border border-border rounded-card bg-background text-foreground text-[13px] focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">All Risk Levels</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-border rounded-card bg-background text-foreground text-[13px] focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">All Statuses</option>
              <option value="Clear">Clear</option>
              <option value="Match">Match</option>
              <option value="Potential Match">Potential Match</option>
              <option value="Pending">Pending</option>
              <option value="Not Screened">Not Screened</option>
            </select>
          </div>

          <p className="text-[11px] text-muted-foreground">
            Showing {filteredParties.length} of {store.parties.length} parties
          </p>
        </div>

        {/* Party Table */}
        <div className="bg-card rounded-card border border-border overflow-hidden">
          <table className="w-full text-[13px]">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground">Party Name</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground">Type</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground">Country</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground">Risk Score</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground">Last Screened</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground">Licenses</th>
                <th className="px-4 py-3 text-left text-[12px] font-semibold text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredParties.map(party => (
                <React.Fragment key={party.partyId}>
                  <tr className="hover:bg-muted/50 transition-colors cursor-pointer">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{party.legalName}</p>
                      {party.aliases.length > 0 && (
                        <p className="text-[11px] text-muted-foreground">{party.aliases[0]}</p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-[13px]">{party.type}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-semibold">{party.countryCode}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full ${getRiskColor(party.riskScore)}`}
                            style={{width: `${party.riskScore}%`}}
                          ></div>
                        </div>
                        <span className="text-[12px] font-semibold">{party.riskScore}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-1 rounded text-[11px] font-medium ${getScreeningStatusColor(party.screeningStatus)}`}>
                        {party.screeningStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-muted-foreground">
                      {formatDate(party.lastScreenedDate)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[12px] font-semibold text-accent">{party.linkedLicenses.length}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setExpandedParty(expandedParty === party.partyId ? null : party.partyId)}
                        className="text-accent hover:text-accent/80 text-[12px] font-medium"
                      >
                        {expandedParty === party.partyId ? '▼' : '▶'}
                      </button>
                    </td>
                  </tr>

                  {expandedParty === party.partyId && (
                    <tr className="bg-muted/30">
                      <td colSpan="8" className="px-4 py-4">
                        <PartyDetailExpanded
                          party={party}
                          store={store}
                          onShowScreening={setShowScreeningDetail}
                        />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Screening Detail Modal */}
        {showScreeningDetail && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-card border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <ScreeningDetailModal
                screeningId={showScreeningDetail}
                store={store}
                onClose={() => setShowScreeningDetail(null)}
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  const PartyDetailExpanded = ({ party, store, onShowScreening }) => {
    const screeningResults = store.screenings.filter(s => s.partyId === party.partyId);

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-[11px] text-muted-foreground font-medium mb-1">Address</p>
            <p className="text-[12px] text-foreground">{party.address}</p>
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground font-medium mb-1">Affiliation</p>
            <p className="text-[12px] text-foreground">
              {party.governmentAffiliated && <span className="block">Government</span>}
              {party.militaryAffiliated && <span className="block">Military</span>}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground font-medium mb-1">Notes</p>
            <p className="text-[12px] text-foreground">{party.notes}</p>
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <h4 className="text-[13px] font-semibold mb-3">Screening History</h4>
          {screeningResults.length > 0 ? (
            <div className="space-y-2">
              {screeningResults.map(screening => (
                <div key={screening.screeningId} className="flex items-center justify-between bg-background p-3 rounded text-[12px] border border-border">
                  <div className="flex-1">
                    <p className="font-medium">{screening.provider}</p>
                    <p className="text-[11px] text-muted-foreground">{screening.matchType}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-[11px] font-medium ${getScreeningStatusColor(screening.status)}`}>
                      {screening.status}
                    </span>
                    <button
                      onClick={() => onShowScreening(screening.screeningId)}
                      className="text-accent hover:text-accent/80 font-medium text-[11px]"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[12px] text-muted-foreground">No screening results</p>
          )}
        </div>

        <div className="border-t border-border pt-4">
          <h4 className="text-[13px] font-semibold mb-3">Linked Authorizations</h4>
          {party.linkedLicenses.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {party.linkedLicenses.map(lic => (
                <span key={lic} className="px-2 py-1 bg-accent/10 text-accent text-[11px] font-medium rounded">
                  {lic}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[12px] text-muted-foreground">No linked authorizations</p>
          )}
        </div>

        <button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-4 py-2 rounded-card transition-colors text-[13px] mt-4">
          Screen Now
        </button>
      </div>
    );
  };

  // ==================== SCREENING DETAIL MODAL ====================

  const ScreeningDetailModal = ({ screeningId, store, onClose }) => {
    const screening = store.screenings.find(s => s.screeningId === screeningId);
    const party = screening ? store.parties.find(p => p.partyId === screening.partyId) : null;
    const [disposition, setDisposition] = useState('');
    const [rationale, setRationale] = useState('');
    const [tab, setTab] = useState('details');

    if (!screening || !party) {
      return <div className="p-6 text-muted-foreground">Screening not found</div>;
    }

    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-section-head">{party.legalName}</h2>
            <p className="text-[12px] text-muted-foreground mt-1">{screening.screeningId}</p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground text-[20px]"
          >
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-border">
          <button
            onClick={() => setTab('details')}
            className={`px-4 py-2 text-[13px] font-medium border-b-2 transition-colors ${
              tab === 'details'
                ? 'border-accent text-accent'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Details
          </button>
          <button
            onClick={() => setTab('disposition')}
            className={`px-4 py-2 text-[13px] font-medium border-b-2 transition-colors ${
              tab === 'disposition'
                ? 'border-accent text-accent'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Disposition
          </button>
          <button
            onClick={() => setTab('audit')}
            className={`px-4 py-2 text-[13px] font-medium border-b-2 transition-colors ${
              tab === 'audit'
                ? 'border-accent text-accent'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Audit
          </button>
        </div>

        {/* Details Tab */}
        {tab === 'details' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] text-muted-foreground font-medium mb-1">Provider</p>
                <p className="text-[13px] font-semibold">{screening.provider}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-medium mb-1">Status</p>
                <span className={`inline-block px-2 py-1 rounded text-[11px] font-medium ${getScreeningStatusColor(screening.status)}`}>
                  {screening.status}
                </span>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-medium mb-1">Match Type</p>
                <p className="text-[13px]">{screening.matchType}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-medium mb-1">Confidence Score</p>
                <p className="text-[13px] font-semibold">{screening.matchConfidence}%</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-medium mb-1">Screened Date</p>
                <p className="text-[13px]">{formatDate(screening.screenedDate)}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-medium mb-1">Request ID</p>
                <p className="text-[13px] font-mono text-[11px]">{screening.screeningDetails.requestId}</p>
              </div>
            </div>

            {screening.matchedName && (
              <div className="bg-muted/30 border border-border rounded-card p-4">
                <p className="text-[11px] text-muted-foreground font-medium mb-2">Match Details</p>
                <p className="text-[13px] font-semibold mb-2">{screening.matchedName}</p>
                <p className="text-[12px] text-muted-foreground">{screening.matchedListEntry}</p>
              </div>
            )}

            {screening.screeningDetails.listsChecked && (
              <div>
                <p className="text-[11px] text-muted-foreground font-medium mb-2">Lists Checked</p>
                <div className="flex flex-wrap gap-2">
                  {screening.screeningDetails.listsChecked.map(list => (
                    <span key={list} className="px-2 py-1 bg-muted rounded text-[11px] text-foreground">
                      {list}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Disposition Tab */}
        {tab === 'disposition' && (
          <div className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold mb-2">Disposition</label>
              <select
                value={disposition}
                onChange={(e) => setDisposition(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-card bg-background text-foreground text-[13px]"
              >
                <option value="">Select action...</option>
                <option value="confirm">Confirm Match</option>
                <option value="false_positive">Mark as False Positive</option>
                <option value="escalate">Escalate</option>
              </select>
            </div>

            {disposition === 'false_positive' && (
              <div>
                <label className="block text-[12px] font-semibold mb-2">Rationale</label>
                <textarea
                  value={rationale}
                  onChange={(e) => setRationale(e.target.value)}
                  placeholder="Explain why this is a false positive..."
                  className="w-full px-3 py-2 border border-border rounded-card bg-background text-foreground text-[13px] h-24 resize-none"
                />
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-border">
              <button className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-4 py-2 rounded-card text-[13px]">
                Save Disposition
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-muted hover:bg-muted/80 text-foreground font-medium px-4 py-2 rounded-card text-[13px]"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Audit Tab */}
        {tab === 'audit' && (
          <div className="space-y-3">
            <div className="bg-muted/30 border border-border rounded-card p-3">
              <p className="text-[12px] text-muted-foreground">Created: {formatDateTime(screening.screenedDate)}</p>
              <p className="text-[12px] text-muted-foreground">By: Automated System</p>
            </div>
            {screening.disposition && (
              <div className="bg-muted/30 border border-border rounded-card p-3">
                <p className="text-[12px] text-muted-foreground">Disposition: {screening.disposition}</p>
                <p className="text-[12px] text-muted-foreground">Updated: 2026-02-06</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // ==================== COMPLIANCE DECISION VIEW ====================

  const ComplianceDecisionView = () => {
    const [store, setStore] = useState(null);
    const [filterDecision, setFilterDecision] = useState('');
    const [expandedDecision, setExpandedDecision] = useState(null);

    useEffect(() => {
      if (window.ScreeningStore) {
        setStore(window.ScreeningStore.getState());
        const unsubscribe = window.ScreeningStore.subscribe(() => {
          setStore(window.ScreeningStore.getState());
        });
        return unsubscribe;
      }
    }, []);

    const filteredDecisions = useMemo(() => {
      if (!store) return [];
      return store.decisions.filter(d => {
        return !filterDecision || d.decision === filterDecision;
      });
    }, [store, filterDecision]);

    if (!store) {
      return <div className="p-6 text-muted-foreground">Loading...</div>;
    }

    const decisionStats = useMemo(() => {
      return {
        cleared: store.decisions.filter(d => d.decision === 'CLEARED').length,
        hold: store.decisions.filter(d => d.decision === 'HOLD').length,
        blocked: store.decisions.filter(d => d.decision === 'BLOCKED').length,
        reviewRequired: store.decisions.filter(d => d.decision === 'REVIEW_REQUIRED').length
      };
    }, [store]);

    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-page-title">Compliance Decisions</h1>
          <p className="text-muted-foreground text-[13px] mt-1">
            Nose-to-tail decision engine with party screening and return flow tracking
          </p>
        </div>

        {/* Decision Stats */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Cleared" value={decisionStats.cleared} color="text-success" />
          <StatCard label="Hold" value={decisionStats.hold} color="text-warning" />
          <StatCard label="Blocked" value={decisionStats.blocked} color="text-destructive" />
          <StatCard label="Review Req." value={decisionStats.reviewRequired} color="text-accent" />
        </div>

        {/* Filter */}
        <div className="bg-card rounded-card border border-border p-4">
          <div className="flex items-center gap-3">
            <label className="text-[12px] font-semibold text-muted-foreground">Decision Status:</label>
            <select
              value={filterDecision}
              onChange={(e) => setFilterDecision(e.target.value)}
              className="px-3 py-2 border border-border rounded-card bg-background text-foreground text-[13px]"
            >
              <option value="">All Decisions</option>
              <option value="CLEARED">Cleared</option>
              <option value="HOLD">Hold</option>
              <option value="BLOCKED">Blocked</option>
              <option value="REVIEW_REQUIRED">Review Required</option>
            </select>
          </div>
        </div>

        {/* Decision Cards */}
        <div className="space-y-4">
          {filteredDecisions.map(decision => (
            <div key={decision.decisionId} className="bg-card rounded-card border border-border overflow-hidden">
              <div
                onClick={() => setExpandedDecision(expandedDecision === decision.decisionId ? null : decision.decisionId)}
                className="p-4 hover:bg-muted/30 cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="text-[13px] font-semibold">{decision.type}</p>
                      <span className={`px-2 py-1 rounded text-[11px] font-medium ${getDecisionColor(decision.decision)}`}>
                        {decision.decision}
                      </span>
                    </div>
                    <p className="text-[12px] text-muted-foreground mb-2">
                      Case: {decision.caseId} | {decision.classification.jurisdiction} {decision.classification.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {decision.parties.map(p => {
                        const party = store.parties.find(pt => pt.partyId === p.partyId);
                        return (
                          <span key={p.partyId} className="text-[11px] px-2 py-1 bg-muted rounded">
                            {party?.legalName} ({p.role})
                            <span className={`ml-2 px-1 rounded text-[10px] font-medium ${getScreeningStatusColor(p.screeningStatus)}`}>
                              {p.screeningStatus}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-[11px] text-muted-foreground">{formatDate(decision.decisionDate)}</p>
                    <p className="text-[11px] text-muted-foreground mt-2">{decision.decidedBy}</p>
                    <button className="text-accent text-[12px] font-medium mt-3">
                      {expandedDecision === decision.decisionId ? '▼' : '▶'} Details
                    </button>
                  </div>
                </div>
              </div>

              {expandedDecision === decision.decisionId && (
                <ComplianceDecisionDetail decision={decision} store={store} />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ComplianceDecisionDetail = ({ decision, store }) => (
    <div className="border-t border-border p-4 bg-muted/20 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-[11px] text-muted-foreground font-medium mb-1">Authorization</p>
          <p className="text-[13px] font-semibold">{decision.authorization.number}</p>
          <p className="text-[12px] text-muted-foreground">{decision.authorization.type}</p>
        </div>
        <div>
          <p className="text-[11px] text-muted-foreground font-medium mb-1">Authorization Status</p>
          <p className="text-[13px]">{decision.authorization.status}</p>
        </div>
      </div>

      <div>
        <p className="text-[11px] text-muted-foreground font-medium mb-2">Regulatory Basis</p>
        <p className="text-[12px] bg-background p-3 rounded-card border border-border">
          {decision.decisionBasis}
        </p>
      </div>

      <div>
        <p className="text-[11px] text-muted-foreground font-medium mb-2">Proviso Compliance</p>
        <span className={`inline-block px-2 py-1 rounded text-[11px] font-medium ${
          decision.provisoCompliance === 'Compliant'
            ? 'bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-orange-100 text-orange-900 dark:bg-orange-900/30 dark:text-orange-400'
        }`}>
          {decision.provisoCompliance}
        </span>
      </div>

      <div className="border-t border-border pt-4">
        <p className="text-[12px] font-semibold mb-3">Return Flow Status</p>
        <div className="space-y-2">
          {decision.returnFlow && decision.returnFlow.map((flow, idx) => (
            <div key={idx} className="flex items-center justify-between bg-background p-3 rounded-card border border-border">
              <div className="flex-1">
                <p className="text-[12px] font-medium">{flow.system}</p>
                <p className="text-[11px] text-muted-foreground">{flow.field} = {flow.value}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded text-[11px] font-medium ${getReturnStatusColor(flow.status)}`}>
                  {flow.status}
                </span>
                <p className="text-[11px] text-muted-foreground">{formatDateTime(flow.pushedDate)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ==================== RETURN FLOW VIEW ====================

  const ReturnFlowView = () => {
    const [store, setStore] = useState(null);
    const [activeSystem, setActiveSystem] = useState('jira');

    useEffect(() => {
      if (window.ScreeningStore) {
        setStore(window.ScreeningStore.getState());
        const unsubscribe = window.ScreeningStore.subscribe(() => {
          setStore(window.ScreeningStore.getState());
        });
        return unsubscribe;
      }
    }, []);

    const stats = useMemo(() => {
      if (!store) return null;
      return window.ScreeningStore?.getReturnFlowStats();
    }, [store]);

    if (!store || !stats) {
      return <div className="p-6 text-muted-foreground">Loading...</div>;
    }

    const systems = [
      { key: 'jira', name: 'Jira', label: 'Jira' },
      { key: 'teamcenter', name: 'Teamcenter', label: 'Teamcenter' },
      { key: 'oracleSCM', name: 'Oracle SCM', label: 'Oracle SCM' }
    ];

    const getSystemReturns = (systemKey) => {
      return store.returns.filter(r => {
        const key = r.targetSystem.toLowerCase().replace(' ', '');
        return systemKey === 'oracleSCM'
          ? key === 'oraclescm'
          : key === systemKey;
      });
    };

    const successRate = stats.totalReturns > 0
      ? Math.round(((stats.bySystem.jira.success + stats.bySystem.teamcenter.success + stats.bySystem.oracleSCM.success) / stats.totalReturns) * 100)
      : 0;

    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-page-title">Return Flow Monitor</h1>
          <p className="text-muted-foreground text-[13px] mt-1">
            Bidirectional integration with Jira, Teamcenter, and Oracle SCM
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Pushes" value={stats.totalReturns} color="text-accent" />
          <StatCard label="Success Rate" value={successRate} unit="%" color="text-success" />
          <StatCard
            label="Failed"
            value={stats.bySystem.jira.failed + stats.bySystem.teamcenter.failed + stats.bySystem.oracleSCM.failed}
            color="text-destructive"
          />
          <StatCard
            label="Pending"
            value={stats.bySystem.jira.pending + stats.bySystem.teamcenter.pending + stats.bySystem.oracleSCM.pending}
            color="text-warning"
          />
        </div>

        {/* System Tabs */}
        <div className="flex gap-2 border-b border-border">
          {systems.map(system => (
            <button
              key={system.key}
              onClick={() => setActiveSystem(system.key)}
              className={`px-4 py-3 text-[13px] font-medium border-b-2 transition-colors ${
                activeSystem === system.key
                  ? 'border-accent text-accent'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {system.label}
            </button>
          ))}
        </div>

        {/* System Details */}
        {systems.map(system => (
          activeSystem === system.key && (
            <ReturnFlowSystemPanel
              key={system.key}
              system={system}
              stats={stats}
              returns={getSystemReturns(system.key)}
            />
          )
        ))}

        {/* Activity Timeline */}
        <div>
          <h2 className="text-section-head mb-4">Recent Activity</h2>
          <div className="bg-card rounded-card border border-border">
            <div className="divide-y divide-border">
              {store.returns.slice(0, 15).map(ret => (
                <div key={ret.returnId} className="p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-[13px] font-medium">{ret.targetSystem}</p>
                      <p className="text-[12px] text-muted-foreground mt-1">
                        {ret.fieldUpdated} → {ret.valuePushed}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-2">
                        Ref: {ret.targetRef}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-2 py-1 rounded text-[11px] font-medium mb-2 ${getReturnStatusColor(ret.pushStatus)}`}>
                        {ret.pushStatus}
                      </span>
                      <p className="text-[11px] text-muted-foreground">{formatDateTime(ret.pushDate)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ReturnFlowSystemPanel = ({ system, stats, returns }) => {
    const systemStats = stats.bySystem[system.key];
    const totalForSystem = systemStats.success + systemStats.failed + systemStats.pending;
    const successRate = totalForSystem > 0
      ? Math.round((systemStats.success / totalForSystem) * 100)
      : 0;

    return (
      <div className="space-y-4">
        {/* Connection Status */}
        <div className="bg-card rounded-card border border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div>
                <p className="text-[13px] font-semibold">{system.name}</p>
                <p className="text-[12px] text-muted-foreground">Connected</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[12px] text-muted-foreground">Success Rate</p>
              <p className="text-[20px] font-bold text-accent">{successRate}%</p>
            </div>
          </div>
        </div>

        {/* Push Summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card rounded-card border border-border p-4">
            <p className="text-[11px] text-muted-foreground font-medium mb-2">Successful</p>
            <p className="text-[24px] font-bold text-success">{systemStats.success}</p>
          </div>
          <div className="bg-card rounded-card border border-border p-4">
            <p className="text-[11px] text-muted-foreground font-medium mb-2">Failed</p>
            <p className="text-[24px] font-bold text-destructive">{systemStats.failed}</p>
            {systemStats.failed > 0 && (
              <button className="text-[11px] text-accent font-medium mt-3 hover:underline">
                Retry Failed
              </button>
            )}
          </div>
          <div className="bg-card rounded-card border border-border p-4">
            <p className="text-[11px] text-muted-foreground font-medium mb-2">Pending</p>
            <p className="text-[24px] font-bold text-warning">{systemStats.pending}</p>
          </div>
        </div>

        {/* Recent Pushes */}
        <div>
          <h3 className="text-section-head mb-4">Recent Pushes</h3>
          <div className="bg-card rounded-card border border-border overflow-hidden">
            {returns.length > 0 ? (
              <div className="divide-y divide-border">
                {returns.slice(0, 10).map(ret => (
                  <div key={ret.returnId} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-[13px] font-semibold text-foreground">{ret.fieldUpdated}</p>
                        <p className="text-[12px] text-muted-foreground mt-1">{ret.valuePushed}</p>
                        <p className="text-[11px] text-muted-foreground mt-2">{ret.responseDetails}</p>
                      </div>
                      <div className="text-right ml-4">
                        <span className={`inline-block px-2 py-1 rounded text-[11px] font-medium mb-2 ${getReturnStatusColor(ret.pushStatus)}`}>
                          {ret.pushStatus}
                        </span>
                        <p className="text-[11px] text-muted-foreground">{formatDate(ret.pushDate)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center text-muted-foreground text-[13px]">
                No recent pushes to {system.name}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ==================== EXPORT COMPONENTS ====================

  window.ScreeningComponents = {
    ScreeningDashboard,
    PartyRegistryView,
    ComplianceDecisionView,
    ReturnFlowView,
    ScreeningDetailModal
  };

  console.log('ScreeningComponents module loaded successfully');
})();
