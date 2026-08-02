# Universal AI Memory Layer (Master Index)

**1. Purpose**
Neural Memory Layer for Iron Code / Iron Code Collective

**2. Neuron Registry Table**
| ID | Title | Importance | Status | Summary |
|---|---|---|---|---|
| K-001 | Core Project Identity | 10 | confirmed | Brand definition and core intent |
| K-002 | Transformation Coaching Context | 9 | confirmed | Market scale and domain anchors |
| R-001 | High Performing Men Psychology | 8 | confirmed | Behavioral landscape of target audience |
| R-002 | Competitive Landscape | 7 | confirmed | Whitespace analysis and positioning |
| X-001 | User Data Privacy Risks | 9 | confirmed | Data privacy and threat vectors |
| X-002 | Coaching Terms Risks | 8 | confirmed | Compliance and legal risks |
| T-001 | System Architecture | 10 | confirmed | Tech stack and tooling (React, Vite, 3D) |
| T-002 | Immersive Landing Page Matrix | 9 | confirmed | Feature priorities for the MVP |
| T-003 | Application Validation Protocol | 9 | confirmed | Form validation and spam prevention |
| D-001 | Active Decisions | 10 | confirmed | Ledger of locked architectural and product decisions |
| D-002 | Tradeoffs Archive | 6 | confirmed | Historical record of rejected alternatives |
| L-001 | Telemetry and Feedback | 7 | confirmed | Metrics tracking and future experiments |
| L-002 | Mistakes and Regressions | 9 | confirmed | Self-learning ledger for bugs and errors |
| P-001 | Product Requirements Document | 10 | confirmed | Key epics and system scope |
| P-002 | Functional Specifications | 9 | confirmed | Technical interactions for the form |
| P-003 | Milestone Roadmap | 8 | confirmed | Development stages from start to launch |

**3. Tag Index**
- **foundation**: K-001, K-002
- **research**: R-001, R-002
- **risk**: X-001, X-002
- **architecture/technical**: T-001, T-002, T-003
- **decisions**: D-001, D-002
- **learnings**: L-001, L-002
- **prd**: P-001, P-002, P-003

**4. Knowledge Graph**
```mermaid
flowchart LR
    README["README.md"]
    subgraph layers [ContextLayers]
        K["01_foundation_knowledge"]
        R["02_research_insights"]
        X["03_risk_and_concerns"]
        T["04_architecture_and_technical"]
        D["05_decisions_ledger"]
        L["06_learnings_observations"]
        P["07_product_requirements_prd"]
    end
    README --> K
    README --> R
    README --> X
    README --> T
    README --> D
    README --> L
    README --> P
    K -.->|links| T
    R -.->|links| X
    X -.->|links| T
    T -.->|links| D
    P -.->|links| T
```

**5. Agent Startup Sequence:**
- Read README → K-001, D-001 → task-relevant neurons by tag.
- Always load importance >= 9 when touching application form, database, and 3D implementations.

**6. Post-work update protocol:**
- Update affected neurons + Change Log.
- Add `// @memory: K-001, T-002` to touched source files.
- Never delete; deprecate + supersede.

**7. Pointer to _templates/neuron.md**

**8. Reconciliation note**
- Approach: `.ai_memory/context/` | Verdict: Canonical — implemented per Master AI directive.
- Approach: `.cursor/context/` | Verdict: Adapted to .ai_memory/ per overarching IDE-agnostic instructions.
