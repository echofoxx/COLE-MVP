# COLE MVP v0.1.0

**COLE — Cyber Operations Lethality and Effectiveness Tool** is a local-first, COLE-inspired decision-support prototype for cyber terrain characterization, vulnerability mapping, abstract capability management, mission planning, and effects assessment.

This MVP is built for demonstration and requirements validation. It does **not** perform live cyber operations, scanning, exploitation, payload generation, credential collection, unauthorized access, or command execution. All included data is synthetic.

---

## What This MVP Includes

### 1. Gateway
- Executive dashboard for the COLE workflow
- Three-step flow: Characterize Network → Assess Vulnerabilities → Plan & Analyze Attacks
- Metrics for OEM nodes, vulnerabilities, capability models, and mission risk
- Local audit trail

### 2. Network Characterization / OEM Builder
- Graph-based Operational Environment Model canvas
- Synthetic SCADA network baseline
- Nodes, links, boundaries, zones, and layers
- Node inspector with IP/service/owner/status fields
- Vulnerability-to-node mapping
- Source/target assignment for mission planning
- Drag nodes, connect nodes, add new components, add boundaries, auto-layout

### 3. Functional Characterization
- Mission-function hierarchy
- Example mission functions: Generate Electricity, Boiler Process, Security Monitoring, Engineering Control, Operations Reporting
- Node-to-function mapping table
- Foundation for mission impact rollup

### 4. Vulnerability Management
- NVD-ready vulnerability schema
- Synthetic vulnerability catalog
- Severity, CVSS, affected platform/service, status, source, and update date
- Simulated nightly NVD update
- Manual vulnerability entry

### 5. Capability Management
- Abstract capability catalog
- Performance and reliability fields
- Provenance and accreditation indicators
- Tactic/technique filtering
- Target-configuration similarity scoring
- Select capability for mission plan

### 6. Mission Planning
- Source node, target node, selected capability
- Attack step sequence builder
- Abstract chained probability model
- Effects model selection
- Guardrail panel confirming no operational exploit details

### 7. Results & Assessment
- Operational Status Score
- Compromise Score
- At-Risk Score
- Confidence Score
- Step-by-step calculation details
- Functional mission impact analysis
- Historical calculation runs
- JSON report export

### 8. Groups & Access
- Demo group management
- RBAC-style permission concepts
- Backlog-ready access control boundaries

### 9. Data Exchange
- Full state import/export as JSON
- Results report export
- Draft COLE data schema
- Browser localStorage persistence

---

## Quick Start

### Option A — Open Locally

1. Unzip the package.
2. Open `index.html` in a modern browser.
3. Use the app locally. Data is stored in your browser's localStorage.

### Option B — Run with Python

```bash
cd cole-mvp-v0.1.0
python3 -m http.server 8020
```

Open:

```text
http://localhost:8020
```

### Option C — Run with Docker

```bash
cd cole-mvp-v0.1.0
docker compose up --build -d
```

Open:

```text
http://localhost:8020
```

### Option D — Windows PowerShell

```powershell
cd .\cole-mvp-v0.1.0
.\start-cole.ps1
```

### Option E — macOS/Linux

```bash
cd cole-mvp-v0.1.0
chmod +x start-cole.sh
./start-cole.sh
```

---

## File Structure

```text
cole-mvp-v0.1.0/
  index.html
  src/
    app.js
    styles.css
  data/
    sample-model.json
  docs/
    REQUIREMENTS_TRACEABILITY.md
    ROADMAP.md
  Dockerfile
  docker-compose.yml
  start-cole.ps1
  start-cole.sh
  VERSION.txt
```

---

## Safety and Scope Guardrails

This prototype is intentionally limited to abstract modeling:

- No real exploit content
- No scanning
- No payloads
- No command execution
- No credential harvesting
- No real targeting instructions
- No connections to real external cyber systems
- No live NVD API calls in this version

Future integrations should include authorization controls, audit trails, classification handling, and model accreditation before any connection to real data sources.

---

## Production Upgrade Path

Recommended next build:

1. Add a backend API with FastAPI or Node/Express.
2. Store graph data in Postgres plus a graph layer, or Neo4j if graph analytics becomes central.
3. Add authenticated users, groups, RBAC, and audit logs.
4. Add real import/export contracts for OEM, vulnerability, capability, and results schemas.
5. Add NVD ingestion through a controlled server-side connector.
6. Add model accreditation workflow and data provenance review.
7. Add report builder for commander decision briefs.
8. Add test suite and seeded demo scenarios.
9. Add Dockerized production deployment with Caddy or Nginx.
10. Add optional local AI assistant for explaining results and generating planning notes from approved data only.

---

## Version

COLE MVP v0.1.0 — Local-first static prototype.
