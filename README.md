# ARTES NOESIS MCP · Architecture Preview

**Public architecture preview · In development**

This documentation describes a public projection of the ecosystem's typed relationships and the MCP execution boundary. It is not a copy of the full private vault or a live execution service. No checkpoints, weights, credentials or private source are distributed.

## Ecosystem topology

The overview shows the documented delegation and project relationships, grouped by project. Direct governance, department membership and declared capabilities are shown in each expanded project scope below. These are structural relationships, not an execution sequence or proof of runtime readiness.

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart LR
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph B0["Black Temple · project scope"]
    D0["Black Temple Designer"]
    P0["Black Temple"]
    D0 -->|WORKS_ON| P0
  end
  N -->|DELEGATES_TO| D0
  subgraph B1["Spinekraft · project scope"]
    D1["Spinekraft Designer"]
    P1["Spinekraft"]
    D1 -->|WORKS_ON| P1
  end
  N -->|DELEGATES_TO| D1
  subgraph B2["Tornveil · project scope"]
    D2["Tornveil Designer"]
    P2["Tornveil"]
    D2 -->|WORKS_ON| P2
  end
  N -->|DELEGATES_TO| D2
  subgraph B3["NMITY · project scope"]
    D3["NMITY Designer"]
    P3["NMITY"]
    D3 -->|WORKS_ON| P3
  end
  N -->|DELEGATES_TO| D3
  subgraph B4["Helicomnium · project scope"]
    D4["Helicomnium Designer"]
    P4["Helicomnium"]
    D4 -->|WORKS_ON| P4
  end
  N -->|DELEGATES_TO| D4
  subgraph B5["Holokrom · project scope"]
    D5["Holokrom Designer"]
    P5["Holokrom"]
    D5 -->|WORKS_ON| P5
  end
  N -->|DELEGATES_TO| D5
  subgraph B6["Kranialux · project scope"]
    D6["Kranialux Designer"]
    P6["Kranialux"]
    D6 -->|WORKS_ON| P6
  end
  N -->|DELEGATES_TO| D6
  subgraph B7["ALTAPARTE · project scope"]
    D7["ALTAPARTE Designer"]
    P7["ALTAPARTE"]
    D7 -->|WORKS_ON| P7
  end
  N -->|DELEGATES_TO| D7
  class N hub;
  classDef p0 fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  class D0,P0 p0;
  classDef p1 fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  class D1,P1 p1;
  classDef p2 fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  class D2,P2 p2;
  classDef p3 fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  class D3,P3 p3;
  classDef p4 fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  class D4,P4 p4;
  classDef p5 fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  class D5,P5 p5;
  classDef p6 fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  class D6,P6 p6;
  classDef p7 fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  class D7,P7 p7;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  linkStyle 0 stroke:#FF2666,stroke-width:2px;
  linkStyle 1 stroke:#FF2666,stroke-width:2px;
  linkStyle 2 stroke:#00FECC,stroke-width:2px;
  linkStyle 3 stroke:#00FECC,stroke-width:2px;
  linkStyle 4 stroke:#C1FF29,stroke-width:2px;
  linkStyle 5 stroke:#C1FF29,stroke-width:2px;
  linkStyle 6 stroke:#FFCB47,stroke-width:2px;
  linkStyle 7 stroke:#FFCB47,stroke-width:2px;
  linkStyle 8 stroke:#B477F2,stroke-width:2px;
  linkStyle 9 stroke:#B477F2,stroke-width:2px;
  linkStyle 10 stroke:#00CCFF,stroke-width:2px;
  linkStyle 11 stroke:#00CCFF,stroke-width:2px;
  linkStyle 12 stroke:#FF6A00,stroke-width:2px;
  linkStyle 13 stroke:#FF6A00,stroke-width:2px;
  linkStyle 14 stroke:#FF00A8,stroke-width:2px;
  linkStyle 15 stroke:#FF00A8,stroke-width:2px;
  style B0 fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:1px,filter:none;
  style B1 fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:1px,filter:none;
  style B2 fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:1px,filter:none;
  style B3 fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:1px,filter:none;
  style B4 fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:1px,filter:none;
  style B5 fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:1px,filter:none;
  style B6 fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:1px,filter:none;
  style B7 fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:1px,filter:none;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

[Open the interactive topology](https://savladrian.github.io/artes-noesis-mcp-architecture-preview/) · [Static overview](architecture.svg)

## How the boxes connect

The arrows in the ecosystem diagrams describe **typed relationships**, not messages being sent or code being executed. Read each arrow from its source to its target. The public diagrams are a selected projection of the registry, not a live copy of the Obsidian vault.

| Arrow | What the connection means |
|---|---|
| `Noesis → DELEGATES_TO → Designer` | Noesis identifies the specialist responsible for the domain. This edge records delegation in the architecture; it does not itself launch an agent. |
| `Noesis → GOVERNS → Project` | The project is within Noesis's coordination scope. It is a separate relationship from delegation to the designer. |
| `Designer → WORKS_ON → Project` | Associates the designer with the project context used for that domain. |
| `Designer → MEMBER_OF → Creative Department` | Records organizational membership, not a request or an output. |
| `Designer → HAS_CAPABILITY → Capability` | Declares a capability of that designer. It is not evidence that a tool is installed or that an artifact was produced. |

For example, in the **Black Temple** scope, Noesis delegates to Black Temple Designer and governs Black Temple. The designer works on Black Temple, belongs to Creative Department, and declares The Black Temple Tattoo Artwork. These are five distinct edges; the capability is not the project itself.

### How the connections are represented

The source registry describes entities and typed relationships. In this preview, each Mermaid arrow is written explicitly as `source -->|RELATION| target`. The interactive viewer represents the same kind of connection with node IDs and an edge containing `a` (source ID), `b` (target ID), and `t` (relationship type). Selecting a node highlights its incoming and outgoing edges; selecting an arrow shows the relation. Colors help distinguish types but do not determine the connection. These preview diagrams are maintained as a public snapshot, not a live synchronization of the private registry.

### How MCP components actually communicate

The **planning** and **execution** diagrams describe a different kind of connection: calls, reads and returned data. A task specification enters `plan_task`; the routing planner reads the registry and runtime configuration and returns a `TaskPlan`. A plan may be ready, need clarification or be blocked. `validate_plan` checks the plan again; planning alone does not run an adapter.

For execution, `execute_task` passes the plan or its registered ID to the job manager. The manager revalidates it, checks resource availability when required, and dispatches only permitted adapter steps. Job state and step receipts are persisted; artifacts and hashes are included only when produced. `get_job_status` and `get_evidence` read the recorded state and evidence. A blocked or failed job is not a successful output. Dotted arrows in the planning and execution diagrams indicate reads or checks rather than an additional execution path.

### Project scopes

<details>
<summary>ALTAPARTE · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["ALTAPARTE Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["ALTAPARTE"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["ALTAPARTE Apparel And Physical Graphic Systems"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#FF00A8,color:#FF00A8,stroke-width:2px,filter:none;
  linkStyle default stroke:#FF00A8,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

<details>
<summary>Black Temple · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["Black Temple Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["Black Temple"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["The Black Temple Tattoo Artwork"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#FF2666,color:#FF2666,stroke-width:2px,filter:none;
  linkStyle default stroke:#FF2666,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

<details>
<summary>Helicomnium · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["Helicomnium Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["Helicomnium"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["The Helicomnium Figurative Illustration"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  linkStyle default stroke:#B477F2,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

<details>
<summary>Holokrom · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["Holokrom Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["Holokrom"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["The Holokrom Light, Projection And Spatial Media"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  linkStyle default stroke:#00CCFF,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

<details>
<summary>Kranialux · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["Kranialux Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["Kranialux"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["Kranialux Capture, Imaging And Reconstruction"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#FF6A00,color:#FF6A00,stroke-width:2px,filter:none;
  linkStyle default stroke:#FF6A00,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

<details>
<summary>NMITY · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["NMITY Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["NMITY"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["NMITY Painting, Sculpture And Material Work"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#FFCB47,color:#FFCB47,stroke-width:2px,filter:none;
  linkStyle default stroke:#FFCB47,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

<details>
<summary>Spinekraft · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["Spinekraft Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["Spinekraft"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["Spinekraft Structural And Parametric Products"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  linkStyle default stroke:#00FECC,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

<details>
<summary>Tornveil · typed relationships</summary>

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  N["Noesis"]
  subgraph Coordination["Coordination"]
    D["Tornveil Designer"]
    C["Creative Department"]
  end
  subgraph Context["Project context"]
    P["Tornveil"]
  end
  subgraph Outputs["Declared capability · not a generated artifact"]
    K["Tornveil Organic Structure And Authored Ornament"]
  end
  N -->|DELEGATES_TO| D
  N -->|GOVERNS| P
  D -->|WORKS_ON| P
  D -->|MEMBER_OF| C
  D -->|HAS_CAPABILITY| K
  class D agent;
  class P project;
  class C department;
  class K capability;
  class N hub;
  classDef default fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  linkStyle default stroke:#C1FF29,stroke-width:2px;
  style Coordination fill:transparent,stroke:#555555,color:#A7A7A7;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

</details>

## MCP planning

This is a separate operational view. The planner reads the routing registry and configuration; it does not execute the plan. A request can require clarification or be blocked.

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  subgraph Context["Inputs and read-only context"]
    S["TaskSpec"]
    R["RoutingGraphRegistry"]
    Q["Runtime configuration"]
  end
  subgraph Processing["MCP · planning and validation"]
    T["plan_task"]
    P["RoutingPlanner.plan_task"]
    V["validate_plan"]
    RP["RoutingPlanner.validate_plan"]
  end
  subgraph Outputs["Typed responses"]
    TP["TaskPlan · ready / clarify / blocked"]
    VR["ValidationResult · executable / errors"]
  end
  S -->|input| T
  T -->|calls| P
  P -.->|reads| R
  P -.->|reads limits| Q
  P -->|returns| TP
  TP -->|plan or ID| V
  V -->|calls| RP
  RP -.->|replans and checks| P
  RP -->|returns| VR
  class S,TP,VR result;
  class R,Q system;
  class T,V tool;
  class P,RP process;
  classDef default fill:transparent,stroke:#A7A7A7,color:#A7A7A7,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  linkStyle default stroke:#A7A7A7,stroke-width:2px;
  linkStyle 6 stroke:#FFFFFF,stroke-width:3px;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Processing fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

## MCP execution and outputs

[Open the aligned interactive execution view](https://savladrian.github.io/artes-noesis-mcp-architecture-preview/index.html?view=execution)

Execution revalidates the plan. Resource arbitration applies when required. Job state and evidence can be read separately; an artifact exists only when a permitted adapter actually produces it.

```mermaid
%%{init: {"theme":"base","look":"classic","themeVariables":{"darkMode":true,"background":"#000000","primaryColor":"transparent","secondaryColor":"transparent","tertiaryColor":"transparent","clusterBkg":"transparent","clusterBorder":"#555555","edgeLabelBackground":"#000000"},"themeCSS":"& { background-color:#000000 !important; } .node rect, .node polygon, .node path, .node circle { fill:transparent !important; filter:none !important; box-shadow:none !important; } .node, .cluster, .edgePath path, .flowchart-link, .edgeLabel, .label { filter:none !important; box-shadow:none !important; } .edgeLabel, .edgeLabel rect, .edgeLabel span { background-color:transparent !important; fill:transparent !important; }"}}%%
flowchart TB
  subgraph BlackCanvas[" "]
  subgraph Context["Execution request"]
    P["TaskPlan or registered plan ID"]
  end
  subgraph Processing["MCP · execution boundary"]
    T["execute_task"]
    J["JobManager.execute_plan"]
    V["Revalidate plan"]
    G["Resource arbitration · when required"]
    A["Approved adapter.execute_step"]
    W["Persist job and step receipts"]
  end
  subgraph Outputs["Results and inspection"]
    B["Blocked / cancelled / failed / completed"]
    F["Artifact hashes · when produced"]
    E["Evidence receipt"]
    S["get_job_status"]
    R["get_evidence"]
  end
  P --> T --> J --> V
  J -->|checks if required| G
  V -->|not executable| W
  J -->|dispatches permitted steps| A
  A -->|step result| W
  A -->|artifact hashes| F
  W --> B
  W --> E
  F --> E
  S -.->|reads job state| W
  R -.->|reads receipt| E
  class P,B,F,E result;
  class T,S,R tool;
  class J,V,G,A,W process;
  classDef default fill:transparent,stroke:#A7A7A7,color:#A7A7A7,stroke-width:2px,filter:none;
  classDef hub fill:transparent,stroke:#FFFFFF,color:#FFFFFF,stroke-width:2px,filter:none;
  classDef agent fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef project fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef capability fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef department fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  classDef tool fill:transparent,stroke:#00CCFF,color:#00CCFF,stroke-width:2px,filter:none;
  classDef process fill:transparent,stroke:#B477F2,color:#B477F2,stroke-width:2px,filter:none;
  classDef result fill:transparent,stroke:#C1FF29,color:#C1FF29,stroke-width:2px,filter:none;
  classDef system fill:transparent,stroke:#00FECC,color:#00FECC,stroke-width:2px,filter:none;
  linkStyle default stroke:#A7A7A7,stroke-width:2px;
  linkStyle 0 stroke:#FFFFFF,stroke-width:3px;
  style Context fill:transparent,stroke:#555555,color:#A7A7A7;
  style Processing fill:transparent,stroke:#555555,color:#A7A7A7;
  style Outputs fill:transparent,stroke:#555555,color:#A7A7A7;
  end
  style BlackCanvas fill:#000000,stroke:#000000,filter:none;
```

## Reading the colors

Nodes have transparent interiors on a black canvas, with no shadows or glow. Colored outlines and labels carry the identity; arrows retain their direction and relationship labels. Each project uses its own accent. White is reserved for the central hub or an exceptional critical invocation, not a ninth project color.

The Vantablack accents are amber `#FFCB47`, cyan `#00CCFF`, lime `#C1FF29`, crimson `#FF2666`, violet `#B477F2` and turquoise `#00FECC`. Cyclamen `#FF00A8` and orange `#FF6A00` extend the project set. Neutral gray denotes shared or unclassified elements.

Project assignments: Black Temple · crimson; Spinekraft · turquoise; Tornveil · lime; NMITY · amber; Helicomnium · violet; Holokrom · cyan; Kranialux · orange; Altaparte · cyclamen. Character shares violet. These are documentation accents, not a replacement for each project's full artistic palette. White highlights the central Noesis hub or a critical MCP invocation; it is not assigned to a project.

## Status

The ecosystem view is a selected projection, not the complete Obsidian graph. The public view omits private notes, paths, credentials and model files. Availability is checked at runtime; catalog membership alone is not qualification. The private implementation remains under validation.
