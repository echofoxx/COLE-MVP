# COLE MVP v0.1.0 — Requirements Traceability

This document maps the MVP implementation to the extracted COLE requirements.

| Requirement Area | MVP Implementation |
|---|---|
| Commander decision support | Gateway metrics, Results & Assessment view, JSON report export |
| Characterize network | OEM graph canvas, nodes, links, boundaries, layers, node properties |
| Network components | Persona, router, firewall, server, workstation, database, HMI, PLC, sensor, radio, UAV, mission function nodes |
| Data-enriched OEM | Node properties include IP/address, OS/firmware, services, owner, function mappings, vulnerability IDs |
| Vulnerability assessment | Vulnerability Management view, synthetic CVE/NVD-ready schema, simulated update, mapping to nodes |
| Capability management | Capability catalog, reliability, tactic, effect, accreditation, provenance, target types, techniques |
| Target similarity scoring | Capability cards calculate target-configuration match against selected target node |
| Mission planning | Source/target/capability selectors, attack step builder, sequence model, effects model |
| Attack sequence modeling | Chained probability model across attack steps |
| Effects-based modeling | Results calculate operational status, compromise score, at-risk score, confidence, and function impacts |
| Functional analysis | Functional Characterization model and Results function rollup |
| Data standards | Data Exchange schema view and JSON import/export |
| Security markings | Top and bottom CUI/demo classification banners |
| Group management | Groups & Access view with RBAC-style permission concepts |
| Audit logging | Local audit trail records model edits, calculation runs, imports, exports, and notes |
| Standalone mode | Static app, localStorage, Docker/Nginx option, Python server option |

## Deliberate MVP Limitations

The app is a safe modeling prototype only. It does not contain operational exploit details, payloads, live scanning, credential workflows, or network execution capability.

## Recommended Acceptance Checks

1. Open the Gateway and confirm all modules are reachable.
2. Open Network Characterization and drag a node.
3. Add a node and attach a vulnerability.
4. Select a source and target node.
5. Open Capability Management and select a capability.
6. Open Mission Planning and add an attack step.
7. Run Calculate.
8. Confirm Results show scores, step details, and functional impact.
9. Export state JSON and results report.
10. Reset demo data and confirm baseline reloads.
