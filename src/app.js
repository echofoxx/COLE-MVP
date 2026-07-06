const STORAGE_KEY = 'cole-mvp-v0.1.0-state';

const VIEWS = [
  { id: 'gateway', icon: '⌂', title: 'Gateway', sub: 'Executive workflow' },
  { id: 'network', icon: '◈', title: 'Network Characterization', sub: 'OEM cyber terrain' },
  { id: 'functional', icon: '▧', title: 'Functional Characterization', sub: 'Mission impact map' },
  { id: 'vulnerabilities', icon: '◆', title: 'Vulnerability Management', sub: 'NVD-ready catalog' },
  { id: 'capabilities', icon: '✦', title: 'Capability Management', sub: 'Performance catalog' },
  { id: 'planning', icon: '⎇', title: 'Mission Planning', sub: 'Attack sequence modeling' },
  { id: 'results', icon: '▤', title: 'Results & Assessment', sub: 'Effects and mission impact' },
  { id: 'groups', icon: '♙', title: 'Groups & Access', sub: 'RBAC demo' },
  { id: 'data', icon: '↔', title: 'Data Exchange', sub: 'Import / export' }
];

const NODE_TYPES = [
  { type: 'Persona', icon: '👤', layer: 'Persona' },
  { type: 'Router', icon: '🛰️', layer: 'Network' },
  { type: 'Firewall', icon: '🛡️', layer: 'Network' },
  { type: 'Server', icon: '▣', layer: 'OSI-7' },
  { type: 'Workstation', icon: '▤', layer: 'OSI-7' },
  { type: 'Database', icon: '◫', layer: 'OSI-7' },
  { type: 'HMI', icon: '🖥️', layer: 'OT/ICS' },
  { type: 'PLC', icon: '▥', layer: 'OT/ICS' },
  { type: 'Sensor', icon: '◌', layer: 'OT/ICS' },
  { type: 'Radio', icon: '📡', layer: 'Network' },
  { type: 'UAV', icon: '✈', layer: 'Geographic' },
  { type: 'Mission Function', icon: '◇', layer: 'Functional Model' }
];

const LAYERS = ['Functional Model', 'Geographic', 'OSI-1', 'OSI-2', 'OSI-3', 'OSI-4', 'OSI-5', 'OSI-6', 'OSI-7', 'Network', 'Persona', 'OT/ICS', 'Time'];

const DEFAULT_STATE = {
  version: '0.1.0',
  activeView: 'gateway',
  lastSaved: null,
  user: { name: 'Demo Planner', role: 'Cyber Planner', domain: 'Local Demo' },
  ui: { selectedNodeId: 'node-operator', linkSourceId: null, capFilter: 'All', visibleLayers: Object.fromEntries(LAYERS.map(l => [l, true])) },
  groups: [
    { id: 'grp-command', name: 'Command Team', members: 4, permissions: ['view-results', 'approve-plan', 'export-report'] },
    { id: 'grp-planning', name: 'Mission Planning Cell', members: 7, permissions: ['edit-oem', 'edit-plan', 'run-analysis'] },
    { id: 'grp-vuln', name: 'Vulnerability Analysts', members: 5, permissions: ['edit-vulnerabilities', 'map-cve', 'import-nvd'] }
  ],
  oems: [
    {
      id: 'oem-scada',
      name: 'Full SCADA Network',
      description: 'Synthetic industrial operations model for COLE MVP demonstration.',
      classification: 'CUI // DEMO',
      updated: new Date().toISOString(),
      functions: [
        { id: 'fn-grid', label: 'Generate Electricity', parentId: null, weight: 1.0, status: 88 },
        { id: 'fn-boiler', label: 'Boiler Process', parentId: 'fn-grid', weight: 0.35, status: 91 },
        { id: 'fn-security', label: 'Security Monitoring', parentId: 'fn-grid', weight: 0.25, status: 84 },
        { id: 'fn-engineering', label: 'Engineering Control', parentId: 'fn-grid', weight: 0.24, status: 89 },
        { id: 'fn-reporting', label: 'Operations Reporting', parentId: 'fn-grid', weight: 0.16, status: 86 }
      ],
      boundaries: [
        { id: 'b1', label: 'Enterprise Zone', x: 52, y: 78, w: 358, h: 282 },
        { id: 'b2', label: 'Control Zone', x: 450, y: 78, w: 420, h: 470 },
        { id: 'b3', label: 'Field Devices', x: 910, y: 130, w: 310, h: 360 }
      ],
      nodes: [
        { id: 'node-operator', label: 'Operator Workstation', type: 'Workstation', layer: 'Persona', x: 94, y: 132, status: 'operational', vulnIds: ['CVE-DEMO-2025-1002'], props: { ip: '10.20.1.44', os: 'Windows Workstation', services: 'RDP, HTTPS', functionIds: ['fn-engineering'], owner: 'Operations' } },
        { id: 'node-bastion', label: 'Jump Server', type: 'Server', layer: 'OSI-7', x: 254, y: 138, status: 'operational', vulnIds: ['CVE-DEMO-2024-4421'], props: { ip: '10.20.1.10', os: 'Linux', services: 'SSH, HTTPS', functionIds: ['fn-engineering'], owner: 'IT' } },
        { id: 'node-fw1', label: 'Enterprise Firewall', type: 'Firewall', layer: 'Network', x: 372, y: 238, status: 'operational', vulnIds: [], props: { ip: '10.20.0.1', os: 'ApplianceOS', services: 'Policy Gateway', functionIds: ['fn-security'], owner: 'Security' } },
        { id: 'node-historian', label: 'Process Historian', type: 'Database', layer: 'OSI-7', x: 532, y: 154, status: 'vulnerable', vulnIds: ['CVE-DEMO-2023-2201', 'CVE-DEMO-2025-1002'], props: { ip: '10.30.3.25', os: 'Server OS', services: 'SQL, OPC-UA', functionIds: ['fn-reporting'], owner: 'Operations' } },
        { id: 'node-hmi', label: 'Primary HMI', type: 'HMI', layer: 'OT/ICS', x: 560, y: 342, status: 'vulnerable', vulnIds: ['CVE-DEMO-2024-8810'], props: { ip: '10.30.4.18', os: 'Embedded HMI', services: 'Modbus, Web UI', functionIds: ['fn-boiler', 'fn-engineering'], owner: 'Control Room' } },
        { id: 'node-plc1', label: 'Boiler PLC A', type: 'PLC', layer: 'OT/ICS', x: 778, y: 315, status: 'operational', vulnIds: ['CVE-DEMO-2023-1199'], props: { ip: '10.30.8.12', os: 'Firmware 4.x', services: 'Modbus/TCP', functionIds: ['fn-boiler'], owner: 'Engineering' } },
        { id: 'node-sensor', label: 'Pressure Sensor', type: 'Sensor', layer: 'OT/ICS', x: 980, y: 262, status: 'operational', vulnIds: [], props: { ip: '10.30.9.53', os: 'Firmware', services: 'Telemetry', functionIds: ['fn-boiler'], owner: 'Field Ops' } },
        { id: 'node-controller', label: 'Safety Controller', type: 'PLC', layer: 'OT/ICS', x: 975, y: 412, status: 'operational', vulnIds: [], props: { ip: '10.30.9.77', os: 'Firmware', services: 'Safety Logic', functionIds: ['fn-security', 'fn-boiler'], owner: 'Safety' } }
      ],
      links: [
        { id: 'ln-1', source: 'node-operator', target: 'node-bastion', label: 'Admin Session', protocol: 'HTTPS/RDP' },
        { id: 'ln-2', source: 'node-bastion', target: 'node-fw1', label: 'Zone Transit', protocol: 'Policy Route' },
        { id: 'ln-3', source: 'node-fw1', target: 'node-historian', label: 'Data Pull', protocol: 'SQL/OPC' },
        { id: 'ln-4', source: 'node-fw1', target: 'node-hmi', label: 'Control Access', protocol: 'HTTPS' },
        { id: 'ln-5', source: 'node-hmi', target: 'node-plc1', label: 'Control Commands', protocol: 'Modbus' },
        { id: 'ln-6', source: 'node-plc1', target: 'node-sensor', label: 'Telemetry', protocol: 'Field Bus' },
        { id: 'ln-7', source: 'node-plc1', target: 'node-controller', label: 'Safety Interlock', protocol: 'Control Bus' },
        { id: 'ln-8', source: 'node-historian', target: 'node-hmi', label: 'Process State', protocol: 'OPC-UA' }
      ]
    }
  ],
  activeOemId: 'oem-scada',
  vulnerabilities: [
    { id: 'CVE-DEMO-2025-1002', source: 'NVD-sim', severity: 'High', cvss: 8.1, title: 'Legacy remote management exposure', affected: 'Workstation / Server OS', status: 'Open', updated: '2026-07-05', notes: 'Synthetic CVE for modeling only.' },
    { id: 'CVE-DEMO-2024-4421', source: 'NVD-sim', severity: 'Medium', cvss: 6.4, title: 'Outdated SSH policy configuration', affected: 'Linux service', status: 'Review', updated: '2026-07-05', notes: 'Synthetic configuration issue.' },
    { id: 'CVE-DEMO-2023-2201', source: 'NVD-sim', severity: 'High', cvss: 8.8, title: 'Database service hardening gap', affected: 'SQL service', status: 'Open', updated: '2026-07-05', notes: 'Synthetic data quality marker.' },
    { id: 'CVE-DEMO-2024-8810', source: 'NVD-sim', severity: 'Critical', cvss: 9.2, title: 'Embedded web interface weakness', affected: 'HMI web UI', status: 'Open', updated: '2026-07-05', notes: 'Synthetic HMI vulnerability.' },
    { id: 'CVE-DEMO-2023-1199', source: 'NVD-sim', severity: 'Medium', cvss: 5.9, title: 'PLC firmware exposure pattern', affected: 'PLC firmware', status: 'Mitigate', updated: '2026-07-05', notes: 'Synthetic OT/ICS vulnerability.' }
  ],
  capabilities: [
    { id: 'cap-access-analysis', name: 'Controlled Access Path Analysis', tactic: 'Initial Access', reliability: 0.72, effect: 'Access likelihood estimate', accredited: true, provenance: 'Synthetic COLE MVP model', prerequisites: ['Network reachability', 'matching exposed service'], targetTypes: ['Server', 'Workstation', 'HMI'], techniques: ['Reachability', 'Service exposure'], description: 'Abstract capability model that estimates feasible access path without exploit instructions.' },
    { id: 'cap-credential-risk', name: 'Credential Exposure Risk Model', tactic: 'Credential Access', reliability: 0.61, effect: 'Credential risk estimate', accredited: false, provenance: 'Demo model under review', prerequisites: ['identity path', 'management service'], targetTypes: ['Workstation', 'Server'], techniques: ['Identity dependency', 'access boundary'], description: 'Abstract risk model for credential exposure and lateral movement planning.' },
    { id: 'cap-control-impact', name: 'Control Function Impact Model', tactic: 'Impact', reliability: 0.68, effect: 'Mission function degradation estimate', accredited: true, provenance: 'Synthetic COLE MVP model', prerequisites: ['control node selected', 'mapped mission function'], targetTypes: ['HMI', 'PLC', 'Sensor'], techniques: ['Functional dependency', 'control path'], description: 'Estimates mission effect from degradation of control functions.' },
    { id: 'cap-data-denial', name: 'Operations Data Availability Model', tactic: 'Impact', reliability: 0.58, effect: 'Data availability degradation estimate', accredited: true, provenance: 'Synthetic COLE MVP model', prerequisites: ['data service selected'], targetTypes: ['Database', 'Server'], techniques: ['Data dependency', 'service availability'], description: 'Models risk of unavailable operational data, not a real attack method.' },
    { id: 'cap-discovery', name: 'Terrain Discovery Confidence Model', tactic: 'Discovery', reliability: 0.76, effect: 'Confidence in discovered cyber terrain', accredited: true, provenance: 'Synthetic COLE MVP model', prerequisites: ['known asset inventory'], targetTypes: ['Router', 'Firewall', 'Server', 'Workstation', 'HMI', 'PLC'], techniques: ['Inventory inference', 'service classification'], description: 'Supports characterization and confidence scoring for cyber terrain.' }
  ],
  missionPlan: {
    id: 'plan-demo',
    name: 'SCADA Mission Effects Estimate',
    sourceId: 'node-operator',
    targetId: 'node-hmi',
    sequenceType: 'Chained Probability Model',
    effectModel: 'Functional Mission Impact',
    selectedCapabilityId: 'cap-control-impact',
    steps: [
      { id: 'step-1', sourceId: 'node-operator', targetId: 'node-bastion', capabilityId: 'cap-access-analysis', note: 'Establish modeled access path.' },
      { id: 'step-2', sourceId: 'node-bastion', targetId: 'node-hmi', capabilityId: 'cap-control-impact', note: 'Estimate control-function impact.' }
    ],
    results: null,
    history: []
  },
  audit: [
    { ts: new Date().toISOString(), actor: 'system', action: 'Initialized COLE MVP with synthetic SCADA OEM.' }
  ]
};

let state = loadState();
let drag = null;

function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
function uid(prefix) { return `${prefix}-${Math.random().toString(36).slice(2, 9)}`; }
function nowIso() { return new Date().toISOString(); }
function fmtDate(iso) { try { return new Date(iso).toLocaleString(); } catch { return iso; } }
function currentOem() { return state.oems.find(o => o.id === state.activeOemId) || state.oems[0]; }
function getNode(id) { return currentOem().nodes.find(n => n.id === id); }
function getCapability(id) { return state.capabilities.find(c => c.id === id); }
function getVuln(id) { return state.vulnerabilities.find(v => v.id === id); }
function getType(type) { return NODE_TYPES.find(t => t.type === type) || { icon: '□', layer: 'Network' }; }
function visibleNode(node) { return state.ui.visibleLayers[node.layer] !== false; }
function severityClass(sev) {
  const s = String(sev || '').toLowerCase();
  if (s.includes('critical')) return 'danger';
  if (s.includes('high')) return 'warn';
  if (s.includes('medium')) return 'primary';
  return 'success';
}
function saveState() {
  state.lastSaved = nowIso();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to load saved state', err);
  }
  return clone(DEFAULT_STATE);
}
function audit(action) {
  state.audit.unshift({ ts: nowIso(), actor: state.user.name, action });
  state.audit = state.audit.slice(0, 50);
  saveState();
}
function toast(message) {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }
  const item = document.createElement('div');
  item.className = 'toast';
  item.textContent = message;
  stack.prepend(item);
  setTimeout(() => item.remove(), 3600);
}

function render() {
  const active = VIEWS.find(v => v.id === state.activeView) || VIEWS[0];
  document.getElementById('app').innerHTML = `
    <div class="app-shell">
      ${renderSidebar()}
      <main class="main">
        <section class="topbar">
          <div class="topbar-left">
            <h1 class="page-title">${escapeHtml(active.title)}</h1>
            <p class="page-subtitle">${escapeHtml(active.sub)} · ${escapeHtml(currentOem().name)} · ${state.lastSaved ? `Saved ${fmtDate(state.lastSaved)}` : 'Local demo state'}</p>
          </div>
          <div class="topbar-actions">
            <button class="btn small" onclick="COLE.quickSave()">💾 Save</button>
            <button class="btn small" onclick="COLE.exportJson()">⇩ Export JSON</button>
            <label class="btn small ghost">⇧ Import <input type="file" accept="application/json" hidden onchange="COLE.importJson(event)" /></label>
            <button class="btn small danger" onclick="COLE.resetDemo()">Reset</button>
          </div>
        </section>
        <section class="content">${renderActiveView()}</section>
      </main>
    </div>
  `;
  hydrateView();
}

function renderSidebar() {
  const vulnOpen = state.vulnerabilities.filter(v => ['Open', 'Review'].includes(v.status)).length;
  const capAccredited = state.capabilities.filter(c => c.accredited).length;
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-kicker">Cyber Operations</div>
        <h1>COLE</h1>
        <p>Lethality and Effectiveness Tool — local-first mission planning prototype.</p>
      </div>
      <div class="status-stack">
        <div class="status-pill"><span>API Offline · Local Mode</span><i class="status-dot warn"></i></div>
        <div class="status-pill"><span>Demo Auth Pending</span><i class="status-dot off"></i></div>
        <div class="status-pill"><span>No Live Cyber Actions</span><i class="status-dot"></i></div>
      </div>
      <nav class="nav">
        ${VIEWS.map(v => `
          <button class="nav-btn ${state.activeView === v.id ? 'active' : ''}" onclick="COLE.setView('${v.id}')">
            <span class="nav-icon">${v.icon}</span>
            <span><span class="nav-title">${escapeHtml(v.title)}</span><span class="nav-sub">${escapeHtml(v.sub)}</span></span>
            <span class="nav-badge">${navBadge(v.id, vulnOpen, capAccredited)}</span>
          </button>
        `).join('')}
      </nav>
      <div class="sidebar-actions">
        <button class="btn" onclick="COLE.calculatePlan()"><span>⚙</span><span>Run Effects Calculation</span></button>
        <button class="btn ghost" onclick="COLE.showAbout()"><span>ⓘ</span><span>About / Guardrails</span></button>
      </div>
    </aside>
  `;
}
function navBadge(id, vulnOpen, capAccredited) {
  const oem = currentOem();
  if (id === 'network') return oem.nodes.length;
  if (id === 'vulnerabilities') return vulnOpen;
  if (id === 'capabilities') return capAccredited;
  if (id === 'planning') return state.missionPlan.steps.length;
  if (id === 'results') return state.missionPlan.history.length;
  if (id === 'groups') return state.groups.length;
  return 'MVP';
}
function renderActiveView() {
  switch (state.activeView) {
    case 'gateway': return renderGateway();
    case 'network': return renderNetwork();
    case 'functional': return renderFunctional();
    case 'vulnerabilities': return renderVulnerabilities();
    case 'capabilities': return renderCapabilities();
    case 'planning': return renderPlanning();
    case 'results': return renderResults();
    case 'groups': return renderGroups();
    case 'data': return renderData();
    default: return renderGateway();
  }
}

function renderGateway() {
  const oem = currentOem();
  const mappedVulns = oem.nodes.reduce((sum, n) => sum + (n.vulnIds || []).length, 0);
  const criticalNodes = oem.nodes.filter(n => ['vulnerable', 'degraded', 'compromised'].includes(n.status)).length;
  const last = state.missionPlan.results;
  return `
    <div class="grid">
      <div class="grid cols-4">
        <div class="metric"><div class="metric-label">OEM Components</div><div class="metric-value">${oem.nodes.length}</div><div class="metric-note">Nodes across enterprise, control, and field zones.</div></div>
        <div class="metric"><div class="metric-label">Mapped Vulnerabilities</div><div class="metric-value">${mappedVulns}</div><div class="metric-note">Synthetic NVD-ready findings linked to targets.</div></div>
        <div class="metric"><div class="metric-label">Capability Models</div><div class="metric-value">${state.capabilities.length}</div><div class="metric-note">${state.capabilities.filter(c => c.accredited).length} accredited demo models.</div></div>
        <div class="metric"><div class="metric-label">Mission Risk</div><div class="metric-value">${last ? Math.round(last.atRiskScore) : criticalNodes * 12}%</div><div class="metric-note">Calculated from model data, not live cyber activity.</div></div>
      </div>
      <div class="workflow">
        <div class="workflow-card">
          <div class="workflow-num">1</div>
          <h2>Characterize Network</h2>
          <p>Build a data-enriched Operational Environment Model with nodes, boundaries, network relationships, mission dependencies, properties, services, and layers.</p>
          <br><button class="btn primary" onclick="COLE.setView('network')">Open OEM Builder</button>
        </div>
        <div class="workflow-card">
          <div class="workflow-num">2</div>
          <h2>Assess Vulnerabilities</h2>
          <p>Map vulnerabilities to target components, review severity, and connect vulnerability context to cyber terrain and planning inputs.</p>
          <br><button class="btn primary" onclick="COLE.setView('vulnerabilities')">Review Catalog</button>
        </div>
        <div class="workflow-card">
          <div class="workflow-num">3</div>
          <h2>Plan & Analyze Attacks</h2>
          <p>Construct a safe, abstract attack sequence model, estimate aggregate effects, and infer mission impact without executing cyber operations.</p>
          <br><button class="btn primary" onclick="COLE.setView('planning')">Open Mission Planner</button>
        </div>
      </div>
      <div class="grid cols-2">
        <div class="card">
          <div class="card-header"><div><div class="card-title">Commander Decision Outputs</div><div class="card-subtitle">Designed to support targeting, weaponeering-style analysis, and planning in a non-operational demo environment.</div></div><span class="badge primary">Traceable</span></div>
          <div class="card-body timeline">
            ${['Operational status estimate', 'Compromise likelihood estimate', 'At-risk score', 'Functional mission impact', 'Attack sequence comparison', 'Assumptions and provenance'].map((x, i) => `<div class="timeline-item"><div class="timeline-title">${i+1}. ${x}</div><div class="timeline-note">Included in MVP calculations and results traceability.</div></div>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div><div class="card-title">Recent Audit Trail</div><div class="card-subtitle">Local audit events for repeatability and demonstration.</div></div><button class="btn small" onclick="COLE.addAuditNote()">Add Note</button></div>
          <div class="card-body timeline">
            ${state.audit.slice(0, 8).map(a => `<div class="timeline-item"><div class="timeline-title">${escapeHtml(a.action)}</div><div class="timeline-note">${escapeHtml(a.actor)} · ${fmtDate(a.ts)}</div></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderNetwork() {
  return `
    <div class="grid sidebar-layout">
      <div class="card canvas-card">
        <div class="canvas-toolbar">
          <button class="btn small primary" onclick="COLE.newOem()">＋ New OEM</button>
          <button class="btn small" onclick="COLE.duplicateOem()">⧉ Duplicate</button>
          <button class="btn small" onclick="COLE.addBoundary()">▱ Add Boundary</button>
          <button class="btn small ${state.ui.linkSourceId ? 'warn' : ''}" onclick="COLE.toggleConnectMode()">${state.ui.linkSourceId ? 'Connecting… select target' : '↔ Connect Nodes'}</button>
          <button class="btn small" onclick="COLE.autoLayout()">◎ Auto Layout</button>
          <span class="badge primary">${escapeHtml(currentOem().classification)}</span>
        </div>
        <div class="canvas-area"><svg id="networkCanvas" aria-label="Operational Environment Model graph"></svg></div>
      </div>
      <aside class="grid">
        <div class="card pad">
          <h3>Add Component</h3><br>
          <div class="palette">
            ${NODE_TYPES.map(t => `<button class="btn small" onclick="COLE.addNode('${t.type}')">${t.icon} ${escapeHtml(t.type)}</button>`).join('')}
          </div>
        </div>
        <div class="card pad">
          <h3>Visible Layers</h3><br>
          <div class="grid">
            ${LAYERS.map(layer => `<label class="status-pill"><span>${escapeHtml(layer)}</span><input type="checkbox" ${state.ui.visibleLayers[layer] !== false ? 'checked' : ''} onchange="COLE.toggleLayer('${layer}', this.checked)"></label>`).join('')}
          </div>
        </div>
        ${renderNodeInspector()}
      </aside>
    </div>
  `;
}
function renderNodeInspector() {
  const node = getNode(state.ui.selectedNodeId);
  if (!node) return `<div class="card pad"><h3>Node Inspector</h3><div class="empty-state">Select a node on the canvas to edit properties.</div></div>`;
  const vulns = (node.vulnIds || []).map(getVuln).filter(Boolean);
  return `
    <div class="card pad">
      <h3>Node Inspector</h3><br>
      <label class="field">Label <input class="input" value="${escapeHtml(node.label)}" onchange="COLE.updateNode('label', this.value)"></label><br>
      <label class="field">Status
        <select class="select" onchange="COLE.updateNode('status', this.value)">
          ${['operational','vulnerable','degraded','compromised','unknown'].map(s => `<option value="${s}" ${node.status === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </label><br>
      <div class="property-list">
        <div class="kv"><strong>Type</strong><span>${escapeHtml(node.type)}</span></div>
        <div class="kv"><strong>Layer</strong><span>${escapeHtml(node.layer)}</span></div>
        <div class="kv"><strong>IP / Address</strong><span>${escapeHtml(node.props.ip || 'n/a')}</span></div>
        <div class="kv"><strong>OS / Firmware</strong><span>${escapeHtml(node.props.os || 'n/a')}</span></div>
        <div class="kv"><strong>Services</strong><span>${escapeHtml(node.props.services || 'n/a')}</span></div>
        <div class="kv"><strong>Owner</strong><span>${escapeHtml(node.props.owner || 'n/a')}</span></div>
      </div><br>
      <label class="field">Services <input class="input" value="${escapeHtml(node.props.services || '')}" onchange="COLE.updateNodeProp('services', this.value)"></label><br>
      <label class="field">Owner <input class="input" value="${escapeHtml(node.props.owner || '')}" onchange="COLE.updateNodeProp('owner', this.value)"></label><br>
      <div class="grid cols-2">
        <button class="btn small primary" onclick="COLE.setPlanEndpoint('sourceId','${node.id}')">Set Source</button>
        <button class="btn small primary" onclick="COLE.setPlanEndpoint('targetId','${node.id}')">Set Target</button>
      </div><br>
      <h3>Mapped Vulnerabilities</h3><br>
      <div class="grid">
        ${vulns.length ? vulns.map(v => `<span class="badge ${severityClass(v.severity)}">${escapeHtml(v.id)} · ${escapeHtml(v.severity)}</span>`).join('') : '<span class="badge success">No mapped vulnerabilities</span>'}
      </div><br>
      <label class="field">Attach Vulnerability
        <select class="select" onchange="COLE.attachVuln(this.value); this.value=''">
          <option value="">Choose vulnerability…</option>
          ${state.vulnerabilities.map(v => `<option value="${v.id}">${escapeHtml(v.id)} — ${escapeHtml(v.title)}</option>`).join('')}
        </select>
      </label><br>
      <button class="btn danger" onclick="COLE.deleteSelectedNode()">Delete Node</button>
    </div>
  `;
}

function renderFunctional() {
  const oem = currentOem();
  const funcs = oem.functions || [];
  const parentOptions = `<option value="">Top Level</option>` + funcs.map(f => `<option value="${f.id}">${escapeHtml(f.label)}</option>`).join('');
  return `
    <div class="grid cols-2">
      <div class="card">
        <div class="card-header"><div><div class="card-title">Mission / Functional Model</div><div class="card-subtitle">Map cyber terrain to tangible mission effects.</div></div><span class="badge purple">${funcs.length} functions</span></div>
        <div class="card-body timeline">
          ${renderFunctionTree(null, funcs)}
        </div>
      </div>
      <div class="grid">
        <div class="card pad">
          <h3>Add Mission Function</h3><br>
          <div class="grid cols-2">
            <label class="field">Function Name <input class="input" id="newFuncName" placeholder="e.g., Maintain Air Picture"></label>
            <label class="field">Parent <select class="select" id="newFuncParent">${parentOptions}</select></label>
          </div><br>
          <button class="btn primary" onclick="COLE.addFunction()">Add Function</button>
        </div>
        <div class="card pad">
          <h3>Node-to-Function Mapping</h3><br>
          <div class="table-wrap"><table><thead><tr><th>Node</th><th>Functions</th><th>Status</th></tr></thead><tbody>
            ${oem.nodes.map(n => `<tr><td>${escapeHtml(n.label)}</td><td>${(n.props.functionIds || []).map(id => escapeHtml((funcs.find(f => f.id === id) || {}).label || id)).join('<br>') || 'Unmapped'}</td><td><span class="badge ${n.status === 'operational' ? 'success' : n.status === 'vulnerable' ? 'warn' : 'danger'}">${escapeHtml(n.status)}</span></td></tr>`).join('')}
          </tbody></table></div>
        </div>
        <div class="card pad">
          <h3>Functional Analysis Notes</h3><br>
          <p class="card-subtitle">The MVP rolls node risk into mission-function scores using mapped dependencies and function weights. Future versions should support mission thread import, dependency strength, confidence, and commander-defined operational thresholds.</p>
        </div>
      </div>
    </div>
  `;
}
function renderFunctionTree(parentId, funcs, depth = 0) {
  const children = funcs.filter(f => (f.parentId || null) === (parentId || null));
  if (!children.length && depth === 0) return '<div class="empty-state">No functions yet.</div>';
  return children.map(f => `
    <div class="timeline-item" style="margin-left:${depth * 18}px">
      <div class="timeline-title">${escapeHtml(f.label)} <span class="badge ${f.status >= 85 ? 'success' : f.status >= 70 ? 'warn' : 'danger'}">${Math.round(f.status)}% status</span></div>
      <div class="timeline-note">Weight ${Number(f.weight || 0).toFixed(2)} · ${funcs.filter(x => x.parentId === f.id).length} sub-functions</div>
      ${renderFunctionTree(f.id, funcs, depth + 1)}
    </div>
  `).join('');
}

function renderVulnerabilities() {
  return `
    <div class="grid">
      <div class="grid cols-4">
        ${['Critical','High','Medium','Low'].map(s => `<div class="metric"><div class="metric-label">${s}</div><div class="metric-value">${state.vulnerabilities.filter(v => v.severity === s).length}</div><div class="metric-note">Catalog findings linked to OEM nodes.</div></div>`).join('')}
      </div>
      <div class="card">
        <div class="card-header"><div><div class="card-title">Vulnerability Catalog</div><div class="card-subtitle">NVD-ready schema with local synthetic findings. The update button simulates nightly NVD ingestion.</div></div><button class="btn primary" onclick="COLE.simulateNvdUpdate()">↻ Simulate NVD Update</button></div>
        <div class="card-body table-wrap">
          <table><thead><tr><th>ID</th><th>Severity</th><th>CVSS</th><th>Title</th><th>Affected</th><th>Status</th><th>Mapped Nodes</th></tr></thead><tbody>
            ${state.vulnerabilities.map(v => `<tr><td><strong>${escapeHtml(v.id)}</strong><br><span class="card-subtitle">${escapeHtml(v.source)} · ${escapeHtml(v.updated)}</span></td><td><span class="badge ${severityClass(v.severity)}">${escapeHtml(v.severity)}</span></td><td>${escapeHtml(v.cvss)}</td><td>${escapeHtml(v.title)}</td><td>${escapeHtml(v.affected)}</td><td>${escapeHtml(v.status)}</td><td>${mappedNodesForVuln(v.id).map(n => escapeHtml(n.label)).join('<br>') || 'Unmapped'}</td></tr>`).join('')}
          </tbody></table>
        </div>
      </div>
      <div class="card pad">
        <h3>Add Manual Vulnerability</h3><br>
        <div class="grid cols-4">
          <label class="field">ID <input class="input" id="vulnId" placeholder="CVE-DEMO-..." /></label>
          <label class="field">Severity <select class="select" id="vulnSeverity"><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label>
          <label class="field">CVSS <input class="input" id="vulnCvss" type="number" step="0.1" value="5.0" /></label>
          <label class="field">Affected <input class="input" id="vulnAffected" placeholder="service / platform" /></label>
        </div><br>
        <label class="field">Title <input class="input" id="vulnTitle" placeholder="Human-readable finding title" /></label><br>
        <button class="btn primary" onclick="COLE.addVulnerability()">Add Vulnerability</button>
      </div>
    </div>
  `;
}
function mappedNodesForVuln(vulnId) { return currentOem().nodes.filter(n => (n.vulnIds || []).includes(vulnId)); }

function renderCapabilities() {
  const tactics = ['All', ...Array.from(new Set(state.capabilities.map(c => c.tactic)))];
  const caps = state.capabilities.filter(c => state.ui.capFilter === 'All' || c.tactic === state.ui.capFilter);
  const target = getNode(state.missionPlan.targetId);
  return `
    <div class="grid">
      <div class="card">
        <div class="card-header"><div><div class="card-title">Capability Management</div><div class="card-subtitle">Catalog performance, provenance, effectiveness, and target matching for abstract capability models.</div></div><span class="badge ${target ? 'primary' : 'warn'}">Target: ${target ? escapeHtml(target.label) : 'None selected'}</span></div>
        <div class="card-body">
          <div class="topbar-actions" style="justify-content:flex-start">
            ${tactics.map(t => `<button class="btn small ${state.ui.capFilter === t ? 'primary' : 'ghost'}" onclick="COLE.setCapFilter('${t}')">${escapeHtml(t)}</button>`).join('')}
          </div><br>
          <div class="grid cols-3">
            ${caps.map(c => renderCapabilityCard(c, target)).join('')}
          </div>
        </div>
      </div>
      <div class="card pad">
        <h3>Add Abstract Capability Model</h3><br>
        <div class="grid cols-4">
          <label class="field">Name <input class="input" id="capName" placeholder="Model name"></label>
          <label class="field">Tactic <input class="input" id="capTactic" placeholder="Impact / Discovery"></label>
          <label class="field">Reliability <input class="input" id="capReliability" type="number" step="0.01" min="0" max="1" value="0.55"></label>
          <label class="field">Accredited <select class="select" id="capAccredited"><option value="true">Yes</option><option value="false">No</option></select></label>
        </div><br>
        <label class="field">Description <input class="input" id="capDescription" placeholder="Abstract, non-operational model description"></label><br>
        <button class="btn primary" onclick="COLE.addCapability()">Add Capability</button>
      </div>
    </div>
  `;
}
function renderCapabilityCard(c, target) {
  const score = target ? Math.round(capabilityMatch(c, target).score * 100) : 0;
  return `
    <div class="card pad">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
        <h3>${escapeHtml(c.name)}</h3>
        <span class="badge ${c.accredited ? 'success' : 'warn'}">${c.accredited ? 'Accredited' : 'Review'}</span>
      </div>
      <p class="card-subtitle">${escapeHtml(c.description)}</p><br>
      <div class="property-list">
        <div class="kv"><strong>Tactic</strong><span>${escapeHtml(c.tactic)}</span></div>
        <div class="kv"><strong>Effect</strong><span>${escapeHtml(c.effect)}</span></div>
        <div class="kv"><strong>Reliability</strong><span>${Math.round(c.reliability * 100)}%</span></div>
        <div class="kv"><strong>Target Match</strong><span>${target ? `${score}%` : 'Select target'}</span></div>
      </div><br>
      <div class="progress ${score < 45 ? 'danger' : score < 70 ? 'warn' : ''}" style="--value:${score}%"><span></span></div><br>
      <div class="grid">${(c.techniques || []).map(t => `<span class="badge primary">${escapeHtml(t)}</span>`).join('')}</div><br>
      <button class="btn primary" onclick="COLE.selectCapability('${c.id}')">Use in Plan</button>
    </div>
  `;
}

function renderPlanning() {
  const oem = currentOem();
  const source = getNode(state.missionPlan.sourceId);
  const target = getNode(state.missionPlan.targetId);
  const cap = getCapability(state.missionPlan.selectedCapabilityId);
  return `
    <div class="grid sidebar-layout">
      <div class="card canvas-card">
        <div class="canvas-toolbar">
          <span class="badge primary">Source: ${source ? escapeHtml(source.label) : 'not selected'}</span>
          <span class="badge warn">Target: ${target ? escapeHtml(target.label) : 'not selected'}</span>
          <span class="badge purple">Capability: ${cap ? escapeHtml(cap.name) : 'not selected'}</span>
          <button class="btn small primary" onclick="COLE.addAttackStep()">＋ Add Attack Step</button>
          <button class="btn small success" onclick="COLE.calculatePlan()">⚙ Calculate</button>
        </div>
        <div class="canvas-area"><svg id="networkCanvas" aria-label="Mission planning graph"></svg></div>
      </div>
      <aside class="grid">
        <div class="card pad">
          <h3>Mission Plan</h3><br>
          <label class="field">Plan Name <input class="input" value="${escapeHtml(state.missionPlan.name)}" onchange="COLE.updatePlan('name', this.value)"></label><br>
          <label class="field">Source Node <select class="select" onchange="COLE.updatePlan('sourceId', this.value)">${oem.nodes.map(n => `<option value="${n.id}" ${state.missionPlan.sourceId === n.id ? 'selected' : ''}>${escapeHtml(n.label)}</option>`).join('')}</select></label><br>
          <label class="field">Target Node <select class="select" onchange="COLE.updatePlan('targetId', this.value)">${oem.nodes.map(n => `<option value="${n.id}" ${state.missionPlan.targetId === n.id ? 'selected' : ''}>${escapeHtml(n.label)}</option>`).join('')}</select></label><br>
          <label class="field">Capability <select class="select" onchange="COLE.updatePlan('selectedCapabilityId', this.value)">${state.capabilities.map(c => `<option value="${c.id}" ${state.missionPlan.selectedCapabilityId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</select></label><br>
          <label class="field">Sequence Type <select class="select" onchange="COLE.updatePlan('sequenceType', this.value)"><option>Chained Probability Model</option><option>Independent Attack Comparison</option><option>Functional Dependency Rollup</option></select></label><br>
          <label class="field">Effects Model <select class="select" onchange="COLE.updatePlan('effectModel', this.value)"><option>Functional Mission Impact</option><option>Access Likelihood Estimate</option><option>Availability Degradation</option></select></label>
        </div>
        <div class="card pad">
          <h3>Attack Sequence</h3><br>
          <div class="timeline">
            ${state.missionPlan.steps.length ? state.missionPlan.steps.map((s, i) => renderAttackStep(s, i)).join('') : '<div class="empty-state">No attack steps yet. Select source, target, capability, then add a step.</div>'}
          </div>
        </div>
        <div class="card pad">
          <h3>Planning Guardrail</h3><br>
          <p class="card-subtitle">This prototype only models abstract likelihood and mission impact. It does not include exploit procedures, live scanning, malware, payloads, credentials, or instructions for unauthorized access.</p>
        </div>
      </aside>
    </div>
  `;
}
function renderAttackStep(s, i) {
  const src = getNode(s.sourceId), tgt = getNode(s.targetId), cap = getCapability(s.capabilityId);
  return `
    <div class="timeline-item">
      <div class="timeline-title">Step ${i + 1}: ${escapeHtml(src?.label || 'Source')} → ${escapeHtml(tgt?.label || 'Target')}</div>
      <div class="timeline-note">${escapeHtml(cap?.name || 'Capability')} · ${escapeHtml(s.note || '')}</div><br>
      <button class="btn small danger" onclick="COLE.removeAttackStep('${s.id}')">Remove</button>
    </div>
  `;
}

function renderResults() {
  const results = state.missionPlan.results;
  if (!results) {
    return `
      <div class="card pad">
        <h2>No calculation run yet</h2>
        <p class="card-subtitle">Open Mission Planning and run the effects calculation to generate operational status, compromise, at-risk, functional impact, and traceability outputs.</p><br>
        <button class="btn primary" onclick="COLE.setView('planning')">Open Mission Planning</button>
        <button class="btn success" onclick="COLE.calculatePlan()">Run Calculation Now</button>
      </div>
    `;
  }
  return `
    <div class="grid">
      <div class="grid cols-4">
        <div class="metric"><div class="metric-label">Operational Status</div><div class="metric-value">${Math.round(results.operationalStatus)}%</div><div class="metric-note">Higher is better; rolled up from target and function status.</div></div>
        <div class="metric"><div class="metric-label">Compromise Score</div><div class="metric-value">${Math.round(results.compromiseScore)}%</div><div class="metric-note">Abstract likelihood estimate across attack chain.</div></div>
        <div class="metric"><div class="metric-label">At-Risk Score</div><div class="metric-value">${Math.round(results.atRiskScore)}%</div><div class="metric-note">Combines vulnerabilities, exposure, and modeled effects.</div></div>
        <div class="metric"><div class="metric-label">Confidence</div><div class="metric-value">${Math.round(results.confidence)}%</div><div class="metric-note">Based on provenance, accreditation, and mapped data completeness.</div></div>
      </div>
      <div class="grid cols-2">
        <div class="card">
          <div class="card-header"><div><div class="card-title">Functional Analysis Results</div><div class="card-subtitle">Mission-level and sub-mission impact rollup.</div></div><button class="btn small" onclick="COLE.exportReport()">Export Report</button></div>
          <div class="card-body timeline">
            ${results.functionalImpacts.map(f => `
              <div class="timeline-item">
                <div class="timeline-title">${escapeHtml(f.label)} <span class="badge ${f.score >= 80 ? 'success' : f.score >= 60 ? 'warn' : 'danger'}">${Math.round(f.score)}% status</span></div>
                <div class="timeline-note">Impact: ${Math.round(f.impact)}% · Dependency evidence: ${escapeHtml(f.evidence)}</div><br>
                <div class="progress ${f.score < 60 ? 'danger' : f.score < 80 ? 'warn' : ''}" style="--value:${Math.round(f.score)}%"><span></span></div>
              </div>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div><div class="card-title">Calculation Details</div><div class="card-subtitle">Inputs, assumptions, and traceability.</div></div><span class="badge primary">${fmtDate(results.ts)}</span></div>
          <div class="card-body">
            <div class="property-list">
              <div class="kv"><strong>Plan</strong><span>${escapeHtml(state.missionPlan.name)}</span></div>
              <div class="kv"><strong>OEM</strong><span>${escapeHtml(currentOem().name)}</span></div>
              <div class="kv"><strong>Sequence</strong><span>${escapeHtml(results.sequenceType)}</span></div>
              <div class="kv"><strong>Effect Model</strong><span>${escapeHtml(results.effectModel)}</span></div>
              <div class="kv"><strong>Aggregate Probability</strong><span>${Math.round(results.aggregateProbability * 100)}%</span></div>
              <div class="kv"><strong>Target</strong><span>${escapeHtml(getNode(state.missionPlan.targetId)?.label || 'n/a')}</span></div>
            </div><br>
            <h3>Attack Results</h3><br>
            <div class="timeline">
              ${results.stepResults.map((r, i) => `<div class="timeline-item"><div class="timeline-title">Step ${i+1}: ${escapeHtml(r.source)} → ${escapeHtml(r.target)}</div><div class="timeline-note">${escapeHtml(r.capability)} · p=${Math.round(r.probability*100)}% · match=${Math.round(r.match*100)}% · ${escapeHtml(r.warning)}</div></div>`).join('')}
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div><div class="card-title">Historical Runs</div><div class="card-subtitle">Immutable local calculation history for comparison and repeatability.</div></div><span class="badge purple">${state.missionPlan.history.length} runs</span></div>
        <div class="card-body table-wrap">
          <table><thead><tr><th>Timestamp</th><th>Operational</th><th>Compromise</th><th>At Risk</th><th>Confidence</th><th>Steps</th></tr></thead><tbody>
            ${state.missionPlan.history.map(h => `<tr><td>${fmtDate(h.ts)}</td><td>${Math.round(h.operationalStatus)}%</td><td>${Math.round(h.compromiseScore)}%</td><td>${Math.round(h.atRiskScore)}%</td><td>${Math.round(h.confidence)}%</td><td>${h.stepResults.length}</td></tr>`).join('')}
          </tbody></table>
        </div>
      </div>
    </div>
  `;
}

function renderGroups() {
  return `
    <div class="grid cols-2">
      <div class="card">
        <div class="card-header"><div><div class="card-title">Group Management</div><div class="card-subtitle">Demo RBAC for OEMs, plans, vulnerability data, and results.</div></div><button class="btn primary" onclick="COLE.addGroup()">＋ Add Group</button></div>
        <div class="card-body timeline">
          ${state.groups.map(g => `<div class="timeline-item"><div class="timeline-title">${escapeHtml(g.name)} <span class="badge primary">${g.members} members</span></div><div class="timeline-note">${g.permissions.map(p => `<span class="badge">${escapeHtml(p)}</span>`).join(' ')}</div></div>`).join('')}
        </div>
      </div>
      <div class="card pad">
        <h3>Access Control Requirements</h3><br>
        <div class="timeline">
          ${['View/edit OEM', 'Run calculations', 'Approve plans', 'Manage capability catalog', 'Manage vulnerability catalog', 'Export reports', 'Move OEM between groups', 'Audit all changes'].map(x => `<div class="timeline-item"><div class="timeline-title">${escapeHtml(x)}</div><div class="timeline-note">Included as a backlog-ready permission boundary for production.</div></div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderData() {
  const schema = {
    oem: ['nodes', 'links', 'boundaries', 'functions', 'classification', 'provenance'],
    node: ['id', 'label', 'type', 'layer', 'status', 'vulnIds', 'props', 'x', 'y'],
    vulnerability: ['id', 'source', 'severity', 'cvss', 'affected', 'status', 'updated'],
    capability: ['id', 'name', 'tactic', 'reliability', 'effect', 'accredited', 'provenance', 'targetTypes'],
    missionPlan: ['sourceId', 'targetId', 'steps', 'effectModel', 'sequenceType', 'results', 'history']
  };
  return `
    <div class="grid cols-2">
      <div class="card pad">
        <h3>Import / Export</h3><br>
        <p class="card-subtitle">The app is local-first and stores data in browser localStorage. Export the full state as JSON for backup, demo handoff, or future API integration.</p><br>
        <div class="grid cols-2">
          <button class="btn primary" onclick="COLE.exportJson()">Export Full State JSON</button>
          <label class="btn">Import State JSON <input type="file" accept="application/json" hidden onchange="COLE.importJson(event)" /></label>
          <button class="btn" onclick="COLE.exportReport()">Export Results Report</button>
          <button class="btn danger" onclick="COLE.resetDemo()">Reset Demo Data</button>
        </div><br>
        <h3>Current State Summary</h3><br>
        <div class="property-list">
          <div class="kv"><strong>OEMs</strong><span>${state.oems.length}</span></div>
          <div class="kv"><strong>Nodes</strong><span>${currentOem().nodes.length}</span></div>
          <div class="kv"><strong>Links</strong><span>${currentOem().links.length}</span></div>
          <div class="kv"><strong>Vulnerabilities</strong><span>${state.vulnerabilities.length}</span></div>
          <div class="kv"><strong>Capabilities</strong><span>${state.capabilities.length}</span></div>
          <div class="kv"><strong>History Runs</strong><span>${state.missionPlan.history.length}</span></div>
        </div>
      </div>
      <div class="card pad">
        <h3>COLE Data Standards Draft</h3><br>
        <pre class="code">${escapeHtml(JSON.stringify(schema, null, 2))}</pre>
      </div>
    </div>
  `;
}

function hydrateView() {
  if (['network', 'planning'].includes(state.activeView)) renderCanvas({ planning: state.activeView === 'planning' });
}

function renderCanvas(opts = {}) {
  const svg = document.getElementById('networkCanvas');
  if (!svg) return;
  const oem = currentOem();
  const width = Math.max(svg.parentElement.clientWidth, 1000);
  const height = Math.max(svg.parentElement.clientHeight, 620);
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.innerHTML = '';

  const defs = createSvg('defs');
  defs.innerHTML = `<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(138,164,191,.78)"></path></marker><marker id="attackArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#ff5c7c"></path></marker>`;
  svg.appendChild(defs);

  (oem.boundaries || []).forEach(b => {
    const g = createSvg('g', { class: 'boundary' });
    g.appendChild(createSvg('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 18 }));
    const t = createSvg('text', { x: b.x + 14, y: b.y + 24 });
    t.textContent = b.label;
    g.appendChild(t);
    svg.appendChild(g);
  });

  oem.links.forEach(l => {
    const a = getNode(l.source), b = getNode(l.target);
    if (!a || !b || !visibleNode(a) || !visibleNode(b)) return;
    const attack = state.missionPlan.steps.some(s => s.sourceId === l.source && s.targetId === l.target);
    const line = createSvg('path', { d: curvedPath(a.x + 70, a.y + 28, b.x + 70, b.y + 28), class: `svg-link ${attack ? 'attack' : ''}`, 'marker-end': `url(#${attack ? 'attackArrow' : 'arrow'})` });
    svg.appendChild(line);
    if (l.label) {
      const mid = { x: (a.x + b.x) / 2 + 70, y: (a.y + b.y) / 2 + 20 };
      const txt = createSvg('text', { x: mid.x, y: mid.y, fill: 'rgba(184,205,226,.72)', 'font-size': 10, 'text-anchor': 'middle' });
      txt.textContent = l.protocol || l.label;
      svg.appendChild(txt);
    }
  });

  if (opts.planning) {
    state.missionPlan.steps.forEach(s => {
      const a = getNode(s.sourceId), b = getNode(s.targetId);
      if (!a || !b || !visibleNode(a) || !visibleNode(b)) return;
      const line = createSvg('path', { d: curvedPath(a.x + 70, a.y + 28, b.x + 70, b.y + 28, 60), class: 'svg-link attack', 'marker-end': 'url(#attackArrow)' });
      svg.appendChild(line);
    });
  }

  oem.nodes.forEach(n => {
    if (!visibleNode(n)) return;
    const type = getType(n.type);
    const g = createSvg('g', { class: `node-card ${state.ui.selectedNodeId === n.id ? 'selected' : ''} ${n.status || ''}`, transform: `translate(${n.x},${n.y})`, 'data-id': n.id, tabindex: 0 });
    g.appendChild(createSvg('rect', { width: 142, height: 58, rx: 14 }));
    const icon = createSvg('text', { x: 14, y: 35, class: 'node-icon' });
    icon.textContent = type.icon;
    g.appendChild(icon);
    const title = createSvg('text', { x: 42, y: 24, class: 'node-title' });
    title.textContent = n.label.length > 18 ? n.label.slice(0, 17) + '…' : n.label;
    g.appendChild(title);
    const sub = createSvg('text', { x: 42, y: 42, class: 'node-type' });
    sub.textContent = `${n.type} · ${(n.vulnIds || []).length} vuln`;
    g.appendChild(sub);
    g.addEventListener('pointerdown', onNodePointerDown);
    g.addEventListener('click', () => COLE.selectNode(n.id));
    svg.appendChild(g);
  });

  svg.addEventListener('pointermove', onCanvasPointerMove);
  svg.addEventListener('pointerup', onCanvasPointerUp);
  svg.addEventListener('pointerleave', onCanvasPointerUp);
}
function createSvg(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}
function curvedPath(x1, y1, x2, y2, curve = 38) {
  const dx = Math.abs(x2 - x1);
  const c = Math.max(curve, dx * 0.25);
  return `M ${x1} ${y1} C ${x1 + c} ${y1}, ${x2 - c} ${y2}, ${x2} ${y2}`;
}
function getSvgPoint(svg, evt) {
  const pt = svg.createSVGPoint();
  pt.x = evt.clientX; pt.y = evt.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
function onNodePointerDown(evt) {
  const nodeId = evt.currentTarget.dataset.id;
  COLE.selectNode(nodeId, false);
  if (state.activeView !== 'network') return;
  const node = getNode(nodeId);
  const svg = document.getElementById('networkCanvas');
  const pt = getSvgPoint(svg, evt);
  drag = { nodeId, offsetX: pt.x - node.x, offsetY: pt.y - node.y, el: evt.currentTarget };
  evt.currentTarget.setPointerCapture(evt.pointerId);
}
function onCanvasPointerMove(evt) {
  if (!drag) return;
  const svg = document.getElementById('networkCanvas');
  const pt = getSvgPoint(svg, evt);
  const node = getNode(drag.nodeId);
  if (!node) return;
  node.x = Math.max(8, Math.min(pt.x - drag.offsetX, 1200));
  node.y = Math.max(8, Math.min(pt.y - drag.offsetY, 650));
  drag.el.setAttribute('transform', `translate(${node.x},${node.y})`);
}
function onCanvasPointerUp() {
  if (drag) {
    audit(`Moved node ${getNode(drag.nodeId)?.label || drag.nodeId}.`);
    drag = null;
    render();
  }
}

function capabilityMatch(capability, target) {
  if (!capability || !target) return { score: 0, reasons: ['missing data'] };
  let score = 0.25;
  const reasons = [];
  if ((capability.targetTypes || []).includes(target.type)) { score += 0.35; reasons.push('target type'); }
  const services = String(target.props.services || '').toLowerCase();
  const text = `${capability.description} ${(capability.prerequisites || []).join(' ')} ${(capability.techniques || []).join(' ')}`.toLowerCase();
  if (services && text.split(/\s+/).some(w => w.length > 4 && services.includes(w))) { score += 0.1; reasons.push('service hints'); }
  const vulnCount = (target.vulnIds || []).length;
  score += Math.min(0.2, vulnCount * 0.08);
  if (vulnCount) reasons.push('mapped vulnerabilities');
  if (target.status === 'vulnerable') score += 0.08;
  if (target.status === 'degraded') score += 0.04;
  return { score: Math.max(0, Math.min(0.97, score)), reasons };
}
function averageCvss(node) {
  const values = (node?.vulnIds || []).map(id => Number(getVuln(id)?.cvss || 0)).filter(Boolean);
  if (!values.length) return 2.5;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
function runCalculation() {
  const oem = currentOem();
  const steps = state.missionPlan.steps;
  const stepResults = steps.map(s => {
    const source = getNode(s.sourceId);
    const target = getNode(s.targetId);
    const cap = getCapability(s.capabilityId);
    const match = capabilityMatch(cap, target).score;
    const severityFactor = Math.min(1, averageCvss(target) / 10);
    const accreditationFactor = cap?.accredited ? 1 : 0.82;
    const probability = Math.max(0.03, Math.min(0.94, (cap?.reliability || 0.45) * match * (0.72 + severityFactor * 0.42) * accreditationFactor));
    return {
      source: source?.label || s.sourceId,
      target: target?.label || s.targetId,
      capability: cap?.name || s.capabilityId,
      probability,
      match,
      accredited: Boolean(cap?.accredited),
      warning: cap?.accredited ? 'accredited demo model' : 'model accreditation review required'
    };
  });
  const aggregateProbability = steps.length ? 1 - stepResults.reduce((acc, r) => acc * (1 - r.probability), 1) : 0;
  const target = getNode(state.missionPlan.targetId);
  const targetCvss = averageCvss(target);
  const dataCompleteness = Math.min(1, (oem.nodes.filter(n => n.props?.services && n.props?.ip).length / Math.max(1, oem.nodes.length)) * 0.75 + 0.25);
  const accreditation = stepResults.length ? stepResults.filter(r => r.accredited).length / stepResults.length : 0.5;
  const confidence = (dataCompleteness * 0.65 + accreditation * 0.35) * 100;
  const compromiseScore = aggregateProbability * 100;
  const atRiskScore = Math.min(100, targetCvss * 5.5 + (target?.vulnIds?.length || 0) * 7 + compromiseScore * 0.42);
  const operationalStatus = Math.max(5, 100 - (atRiskScore * 0.58 + compromiseScore * 0.24));
  const targetFunctions = new Set(target?.props?.functionIds || []);
  const functionalImpacts = (oem.functions || []).map(f => {
    const mappedNodes = oem.nodes.filter(n => (n.props.functionIds || []).includes(f.id));
    const direct = targetFunctions.has(f.id);
    const exposure = mappedNodes.reduce((sum, n) => sum + averageCvss(n) + (n.status === 'vulnerable' ? 2 : n.status === 'degraded' ? 3 : 0), 0) / Math.max(1, mappedNodes.length);
    const impact = Math.min(100, (direct ? atRiskScore * 0.8 : atRiskScore * 0.24) + exposure * 3.2 + aggregateProbability * 20 * (f.weight || 0.2));
    const score = Math.max(0, 100 - impact);
    return { id: f.id, label: f.label, score, impact, evidence: `${mappedNodes.length} mapped node(s), ${direct ? 'direct target dependency' : 'indirect dependency'}` };
  });
  return {
    id: uid('run'),
    ts: nowIso(),
    sequenceType: state.missionPlan.sequenceType,
    effectModel: state.missionPlan.effectModel,
    aggregateProbability,
    operationalStatus,
    compromiseScore,
    atRiskScore,
    confidence,
    stepResults,
    functionalImpacts,
    assumptions: ['Synthetic data only', 'No exploit execution', 'Probability model is illustrative', 'Data provenance and accreditation affect confidence']
  };
}

window.COLE = {
  setView(view) { state.activeView = view; saveState(); render(); },
  quickSave() { saveState(); toast('Saved locally.'); },
  selectNode(id, rerender = true) {
    if (state.ui.linkSourceId && state.ui.linkSourceId !== id) {
      const oem = currentOem();
      oem.links.push({ id: uid('ln'), source: state.ui.linkSourceId, target: id, label: 'User link', protocol: 'Modeled Path' });
      audit(`Connected ${getNode(state.ui.linkSourceId)?.label} to ${getNode(id)?.label}.`);
      state.ui.linkSourceId = null;
    }
    state.ui.selectedNodeId = id;
    saveState();
    if (rerender) render();
  },
  addNode(type) {
    const typeDef = getType(type);
    const oem = currentOem();
    const id = uid('node');
    oem.nodes.push({ id, label: `New ${type}`, type, layer: typeDef.layer, x: 120 + Math.random() * 600, y: 120 + Math.random() * 340, status: 'operational', vulnIds: [], props: { ip: '', os: '', services: '', owner: state.user.name, functionIds: [] } });
    state.ui.selectedNodeId = id;
    audit(`Added ${type} node.`);
    render();
  },
  updateNode(field, value) {
    const node = getNode(state.ui.selectedNodeId); if (!node) return;
    node[field] = value;
    audit(`Updated node ${node.label}.`);
    render();
  },
  updateNodeProp(field, value) {
    const node = getNode(state.ui.selectedNodeId); if (!node) return;
    node.props[field] = value;
    audit(`Updated property ${field} for ${node.label}.`);
    render();
  },
  attachVuln(vulnId) {
    const node = getNode(state.ui.selectedNodeId); if (!node || !vulnId) return;
    node.vulnIds = Array.from(new Set([...(node.vulnIds || []), vulnId]));
    if (node.status === 'operational') node.status = 'vulnerable';
    audit(`Mapped ${vulnId} to ${node.label}.`);
    render();
  },
  deleteSelectedNode() {
    const node = getNode(state.ui.selectedNodeId); if (!node || !confirm(`Delete node ${node.label}?`)) return;
    const oem = currentOem();
    oem.nodes = oem.nodes.filter(n => n.id !== node.id);
    oem.links = oem.links.filter(l => l.source !== node.id && l.target !== node.id);
    state.missionPlan.steps = state.missionPlan.steps.filter(s => s.sourceId !== node.id && s.targetId !== node.id);
    state.ui.selectedNodeId = oem.nodes[0]?.id || null;
    audit(`Deleted node ${node.label}.`);
    render();
  },
  toggleLayer(layer, checked) { state.ui.visibleLayers[layer] = checked; saveState(); render(); },
  toggleConnectMode() {
    if (state.ui.linkSourceId) { state.ui.linkSourceId = null; toast('Connect mode canceled.'); }
    else if (state.ui.selectedNodeId) { state.ui.linkSourceId = state.ui.selectedNodeId; toast('Select another node to create a modeled path.'); }
    else { toast('Select a node first.'); }
    saveState(); render();
  },
  addBoundary() {
    const oem = currentOem();
    oem.boundaries.push({ id: uid('b'), label: `Boundary ${oem.boundaries.length + 1}`, x: 80 + oem.boundaries.length * 30, y: 90 + oem.boundaries.length * 26, w: 280, h: 220 });
    audit('Added network boundary.');
    render();
  },
  autoLayout() {
    const oem = currentOem();
    const cols = Math.ceil(Math.sqrt(oem.nodes.length));
    oem.nodes.forEach((n, i) => { n.x = 90 + (i % cols) * 190; n.y = 120 + Math.floor(i / cols) * 120; });
    audit('Applied auto layout to OEM.');
    render();
  },
  newOem() {
    const oem = clone(DEFAULT_STATE.oems[0]);
    oem.id = uid('oem');
    oem.name = `New OEM ${state.oems.length + 1}`;
    oem.nodes = [];
    oem.links = [];
    oem.boundaries = [];
    oem.functions = [];
    state.oems.push(oem);
    state.activeOemId = oem.id;
    state.ui.selectedNodeId = null;
    audit(`Created ${oem.name}.`);
    render();
  },
  duplicateOem() {
    const oem = clone(currentOem());
    oem.id = uid('oem');
    oem.name = `${oem.name} Copy`;
    oem.updated = nowIso();
    state.oems.push(oem);
    state.activeOemId = oem.id;
    audit(`Duplicated OEM as ${oem.name}.`);
    render();
  },
  setPlanEndpoint(field, nodeId) { state.missionPlan[field] = nodeId; audit(`Set mission plan ${field} to ${getNode(nodeId)?.label}.`); state.activeView = 'planning'; render(); },
  updatePlan(field, value) { state.missionPlan[field] = value; audit(`Updated mission plan ${field}.`); render(); },
  selectCapability(id) { state.missionPlan.selectedCapabilityId = id; audit(`Selected capability ${getCapability(id)?.name}.`); state.activeView = 'planning'; render(); },
  addAttackStep() {
    const { sourceId, targetId, selectedCapabilityId } = state.missionPlan;
    if (!sourceId || !targetId || !selectedCapabilityId) { toast('Select source, target, and capability first.'); return; }
    if (sourceId === targetId) { toast('Source and target must be different.'); return; }
    state.missionPlan.steps.push({ id: uid('step'), sourceId, targetId, capabilityId: selectedCapabilityId, note: 'User-modeled abstract step.' });
    const oem = currentOem();
    if (!oem.links.some(l => l.source === sourceId && l.target === targetId)) oem.links.push({ id: uid('ln'), source: sourceId, target: targetId, label: 'Attack Path', protocol: 'Modeled Path' });
    audit('Added attack step to mission plan.');
    render();
  },
  removeAttackStep(id) { state.missionPlan.steps = state.missionPlan.steps.filter(s => s.id !== id); audit('Removed attack step.'); render(); },
  calculatePlan() {
    if (!state.missionPlan.steps.length) {
      COLE.addAttackStep();
      if (!state.missionPlan.steps.length) return;
    }
    const results = runCalculation();
    state.missionPlan.results = results;
    state.missionPlan.history.unshift(clone(results));
    state.missionPlan.history = state.missionPlan.history.slice(0, 12);
    const target = getNode(state.missionPlan.targetId);
    if (target) target.status = results.compromiseScore > 70 ? 'compromised' : results.atRiskScore > 65 ? 'degraded' : results.atRiskScore > 40 ? 'vulnerable' : 'operational';
    audit(`Ran effects calculation: risk ${Math.round(results.atRiskScore)}%.`);
    state.activeView = 'results';
    render();
  },
  setCapFilter(filter) { state.ui.capFilter = filter; saveState(); render(); },
  addVulnerability() {
    const id = document.getElementById('vulnId').value.trim() || `CVE-DEMO-${new Date().getFullYear()}-${Math.floor(Math.random()*9000+1000)}`;
    const vuln = { id, source: 'manual', severity: document.getElementById('vulnSeverity').value, cvss: Number(document.getElementById('vulnCvss').value || 5), title: document.getElementById('vulnTitle').value.trim() || 'Manual vulnerability finding', affected: document.getElementById('vulnAffected').value.trim() || 'Unspecified', status: 'Open', updated: new Date().toISOString().slice(0,10), notes: 'Manual entry.' };
    state.vulnerabilities.unshift(vuln);
    audit(`Added vulnerability ${vuln.id}.`);
    render();
  },
  simulateNvdUpdate() {
    const vuln = { id: `CVE-DEMO-${new Date().getFullYear()}-${Math.floor(Math.random()*9000+1000)}`, source: 'NVD-sim', severity: ['Medium','High','Critical'][Math.floor(Math.random()*3)], cvss: Number((5 + Math.random()*4.8).toFixed(1)), title: 'Simulated nightly discovery candidate', affected: 'Discovered component signature', status: 'Review', updated: new Date().toISOString().slice(0,10), notes: 'Synthetic simulated import.' };
    state.vulnerabilities.unshift(vuln);
    audit(`Simulated NVD update: ${vuln.id}.`);
    render();
  },
  addCapability() {
    const name = document.getElementById('capName').value.trim() || 'New Abstract Capability Model';
    state.capabilities.unshift({ id: uid('cap'), name, tactic: document.getElementById('capTactic').value.trim() || 'Impact', reliability: Math.max(0, Math.min(1, Number(document.getElementById('capReliability').value || 0.55))), effect: 'User-defined model output', accredited: document.getElementById('capAccredited').value === 'true', provenance: 'Manual demo entry', prerequisites: ['defined target data'], targetTypes: ['Server','Workstation','HMI','PLC'], techniques: ['Abstract modeling'], description: document.getElementById('capDescription').value.trim() || 'Abstract, non-operational capability model.' });
    audit(`Added capability ${name}.`);
    render();
  },
  addFunction() {
    const name = document.getElementById('newFuncName').value.trim();
    if (!name) { toast('Enter a function name.'); return; }
    currentOem().functions.push({ id: uid('fn'), label: name, parentId: document.getElementById('newFuncParent').value || null, weight: 0.2, status: 90 });
    audit(`Added mission function ${name}.`);
    render();
  },
  addGroup() {
    const name = prompt('Group name?');
    if (!name) return;
    state.groups.push({ id: uid('grp'), name, members: 1, permissions: ['view-results'] });
    audit(`Added group ${name}.`);
    render();
  },
  addAuditNote() {
    const note = prompt('Audit note');
    if (!note) return;
    audit(note);
    render();
  },
  exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `cole-mvp-state-${new Date().toISOString().slice(0,10)}.json`);
    audit('Exported state JSON.');
    toast('Exported state JSON.');
  },
  importJson(evt) {
    const file = evt.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported.oems || !imported.capabilities || !imported.vulnerabilities) throw new Error('Missing required COLE fields.');
        state = imported;
        audit('Imported state JSON.');
        render();
        toast('Imported COLE state.');
      } catch (err) { toast(`Import failed: ${err.message}`); }
    };
    reader.readAsText(file);
  },
  exportReport() {
    const r = state.missionPlan.results || runCalculation();
    const report = {
      title: 'COLE MVP Results Report',
      generated: nowIso(),
      guardrail: 'Synthetic modeling report. No live cyber operations or exploit details.',
      oem: currentOem().name,
      missionPlan: state.missionPlan.name,
      results: r,
      attackSteps: state.missionPlan.steps,
      assumptions: r.assumptions
    };
    downloadBlob(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }), `cole-results-report-${new Date().toISOString().slice(0,10)}.json`);
    toast('Exported results report.');
  },
  resetDemo() {
    if (!confirm('Reset all local COLE MVP data to the built-in demo baseline?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = clone(DEFAULT_STATE);
    saveState();
    render();
    toast('Demo reset complete.');
  },
  showAbout() {
    showModal(`
      <div class="card-header"><div><div class="card-title">About COLE MVP v0.1.0</div><div class="card-subtitle">Local-first prototype built from the COLE flyer and demo workflow.</div></div><button class="btn small" onclick="COLE.closeModal()">Close</button></div>
      <div class="card-body grid">
        <p class="card-subtitle">This is a COLE-inspired decision-support prototype for cyber terrain characterization, vulnerability mapping, abstract capability cataloging, mission planning, and effects assessment.</p>
        <div class="timeline-item"><div class="timeline-title">Safety Guardrail</div><div class="timeline-note">The app does not perform scanning, exploitation, payload generation, credential collection, unauthorized access, or command execution. All capabilities and vulnerabilities are synthetic modeling data.</div></div>
        <div class="timeline-item"><div class="timeline-title">Production Backlog</div><div class="timeline-note">Next steps: backend API, real RBAC, graph database, import pipelines, NVD connector, model accreditation workflow, report approvals, and test harness.</div></div>
      </div>
    `);
  },
  closeModal() { document.querySelector('.modal-backdrop')?.remove(); }
};

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}
function showModal(html) {
  COLE.closeModal?.();
  const div = document.createElement('div');
  div.className = 'modal-backdrop';
  div.innerHTML = `<div class="modal">${html}</div>`;
  div.addEventListener('click', e => { if (e.target === div) COLE.closeModal(); });
  document.body.appendChild(div);
}

render();
