# ARTES NOESIS MCP · Architecture Preview

**Public architecture preview · In development**

This documentation describes a public projection of the ecosystem's typed relationships and the MCP execution boundary. It is not a copy of the full private vault or a live execution service. No checkpoints, weights, credentials or private source are distributed.

## Ecosystem topology

The following edges are documented relationships, **not** a sequence of execution. Noesis governs the projects and delegates to their designers; each designer works on the corresponding project. Expand a project scope for its department and declared capability. A declared capability is not proof of runtime readiness.

```mermaid
flowchart TB
  N["Noesis"]
  subgraph Coordination["Coordination · agents"]
    D0["ALTAPARTE Designer"]
    D1["Black Temple Designer"]
    D2["Helicomnium Designer"]
    D3["Holokrom Designer"]
    D4["Kranialux Designer"]
    D5["NMITY Designer"]
    D6["Spinekraft Designer"]
    D7["Tornveil Designer"]
  end
  subgraph Context["Context · projects"]
    P0["ALTAPARTE"]
    P1["Black Temple"]
    P2["Helicomnium"]
    P3["Holokrom"]
    P4["Kranialux"]
    P5["NMITY"]
    P6["Spinekraft"]
    P7["Tornveil"]
  end
  N -->|DELEGATES_TO| D0
  N -->|GOVERNS| P0
  D0 -->|WORKS_ON| P0
  class D0 agent;
  class P0 project;
  N -->|DELEGATES_TO| D1
  N -->|GOVERNS| P1
  D1 -->|WORKS_ON| P1
  class D1 agent;
  class P1 project;
  N -->|DELEGATES_TO| D2
  N -->|GOVERNS| P2
  D2 -->|WORKS_ON| P2
  class D2 agent;
  class P2 project;
  N -->|DELEGATES_TO| D3
  N -->|GOVERNS| P3
  D3 -->|WORKS_ON| P3
  class D3 agent;
  class P3 project;
  N -->|DELEGATES_TO| D4
  N -->|GOVERNS| P4
  D4 -->|WORKS_ON| P4
  class D4 agent;
  class P4 project;
  N -->|DELEGATES_TO| D5
  N -->|GOVERNS| P5
  D5 -->|WORKS_ON| P5
  class D5 agent;
  class P5 project;
  N -->|DELEGATES_TO| D6
  N -->|GOVERNS| P6
  D6 -->|WORKS_ON| P6
  class D6 agent;
  class P6 project;
  N -->|DELEGATES_TO| D7
  N -->|GOVERNS| P7
  D7 -->|WORKS_ON| P7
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
  style Coordination fill:#142630,stroke:#00ccff,color:#e5faff
  style Context fill:#201c2b,stroke:#b477f2,color:#f3e8ff
```

[Open the interactive topology](https://savladrian.github.io/artes-noesis-mcp-architecture-preview/) · [Static overview](architecture.svg)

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

