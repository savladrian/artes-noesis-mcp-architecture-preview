# ARTES NOESIS MCP · Architecture Preview

**Public architecture preview · In development**

This documentation describes a public projection of the ecosystem's typed relationships and the MCP execution boundary. It is not a copy of the full private vault or a live execution service. No checkpoints, weights, credentials or private source are distributed.

## Ecosystem topology

The overview shows the documented delegation and project relationships, grouped by project. Direct governance, department membership and declared capabilities are shown in each expanded project scope below. These are structural relationships, not an execution sequence or proof of runtime readiness.

```mermaid
flowchart LR
  N["Noesis"]
  subgraph B0["Black Temple · project scope"]
    D0["Black Temple Designer"]
    P0["Black Temple"]
    D0 -->|WORKS_ON| P0
  end
  N -->|DELEGATES_TO| D0
  class D0 agent;
  class P0 project;
  subgraph B1["Spinekraft · project scope"]
    D1["Spinekraft Designer"]
    P1["Spinekraft"]
    D1 -->|WORKS_ON| P1
  end
  N -->|DELEGATES_TO| D1
  class D1 agent;
  class P1 project;
  subgraph B2["Tornveil · project scope"]
    D2["Tornveil Designer"]
    P2["Tornveil"]
    D2 -->|WORKS_ON| P2
  end
  N -->|DELEGATES_TO| D2
  class D2 agent;
  class P2 project;
  subgraph B3["NMITY · project scope"]
    D3["NMITY Designer"]
    P3["NMITY"]
    D3 -->|WORKS_ON| P3
  end
  N -->|DELEGATES_TO| D3
  class D3 agent;
  class P3 project;
  subgraph B4["Helicomnium · project scope"]
    D4["Helicomnium Designer"]
    P4["Helicomnium"]
    D4 -->|WORKS_ON| P4
  end
  N -->|DELEGATES_TO| D4
  class D4 agent;
  class P4 project;
  subgraph B5["Holokrom · project scope"]
    D5["Holokrom Designer"]
    P5["Holokrom"]
    D5 -->|WORKS_ON| P5
  end
  N -->|DELEGATES_TO| D5
  class D5 agent;
  class P5 project;
  subgraph B6["Kranialux · project scope"]
    D6["Kranialux Designer"]
    P6["Kranialux"]
    D6 -->|WORKS_ON| P6
  end
  N -->|DELEGATES_TO| D6
  class D6 agent;
  class P6 project;
  subgraph B7["ALTAPARTE · project scope"]
    D7["ALTAPARTE Designer"]
    P7["ALTAPARTE"]
    D7 -->|WORKS_ON| P7
  end
  N -->|DELEGATES_TO| D7
  class D7 agent;
  class P7 project;
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  linkStyle 0 stroke:#beb08e,stroke-width:2px;
  linkStyle 1 stroke:#00ccff,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#00ccff,stroke-width:2px;
  linkStyle 4 stroke:#beb08e,stroke-width:2px;
  linkStyle 5 stroke:#00ccff,stroke-width:2px;
  linkStyle 6 stroke:#beb08e,stroke-width:2px;
  linkStyle 7 stroke:#00ccff,stroke-width:2px;
  linkStyle 8 stroke:#beb08e,stroke-width:2px;
  linkStyle 9 stroke:#00ccff,stroke-width:2px;
  linkStyle 10 stroke:#beb08e,stroke-width:2px;
  linkStyle 11 stroke:#00ccff,stroke-width:2px;
  linkStyle 12 stroke:#beb08e,stroke-width:2px;
  linkStyle 13 stroke:#00ccff,stroke-width:2px;
  linkStyle 14 stroke:#beb08e,stroke-width:2px;
  linkStyle 15 stroke:#00ccff,stroke-width:2px;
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
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

<details>
<summary>Black Temple · typed relationships</summary>

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

<details>
<summary>Helicomnium · typed relationships</summary>

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

<details>
<summary>Holokrom · typed relationships</summary>

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

<details>
<summary>Kranialux · typed relationships</summary>

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

<details>
<summary>NMITY · typed relationships</summary>

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

<details>
<summary>Spinekraft · typed relationships</summary>

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

<details>
<summary>Tornveil · typed relationships</summary>

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  class N hub;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
  linkStyle 0 stroke:#00ccff,stroke-width:2px;
  linkStyle 1 stroke:#b477f2,stroke-width:2px;
  linkStyle 2 stroke:#beb08e,stroke-width:2px;
  linkStyle 3 stroke:#6c9bec,stroke-width:2px;
  linkStyle 4 stroke:#46b86a,stroke-width:2px;
```

</details>

## MCP planning

This is a separate operational view. The planner reads the routing registry and configuration; it does not execute the plan. A request can require clarification or be blocked.

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Processing fill:#30251b,stroke:#c18a52,color:#fff1df
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
```

## MCP execution and outputs

Execution revalidates the plan. Resource arbitration applies when required. Job state and evidence can be read separately; an artifact exists only when a permitted adapter actually produces it.

```mermaid
flowchart TB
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
  classDef hub fill:#ffffff,stroke:#66788a,color:#10202b,stroke-width:2px;
  classDef agent fill:#00ccff,stroke:#007ca0,color:#10202b;
  classDef project fill:#b477f2,stroke:#7740ae,color:#151020;
  classDef capability fill:#46b86a,stroke:#227741,color:#102317;
  classDef department fill:#6c9bec,stroke:#365fa6,color:#101b30;
  classDef tool fill:#00fecc,stroke:#007e67,color:#102520;
  classDef process fill:#c18a52,stroke:#81572d,color:#21170c;
  classDef result fill:#beb08e,stroke:#776544,color:#211a0e;
  classDef system fill:#66869a,stroke:#405d70,color:#ffffff;
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
  style Processing fill:#30251b,stroke:#c18a52,color:#fff1df
  style Outputs fill:#29271e,stroke:#beb08e,color:#fff5da
```

## Reading the colors

Colors identify node classes, not project ownership: white = Noesis, cyan = agent or tool, violet = project, green = capability, blue = department. The execution view distinguishes process, system and result nodes. Edges are labeled with their relationship or operation; dotted arrows indicate reads. The interactive view shows the same selected relationships with zoom and focus.

## Status

The ecosystem view is a selected projection, not the complete Obsidian graph. The public view omits private notes, paths, credentials and model files. Availability is checked at runtime; catalog membership alone is not qualification. The private implementation remains under validation.
