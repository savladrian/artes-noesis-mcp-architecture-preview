# ARTES NOESIS MCP · Architecture Preview

**Public architecture preview · In development**

A documentation-only view of the Model Context Protocol bridge for ARTES NOESIS. It explains how creative context, typed planning, validation, controlled execution and evidence fit together. Runtime availability and authorization are checked separately. No private source, model checkpoints, weights or live tool access are distributed here.

## Topology

![Public MCP topology](architecture.svg)

This curated map includes the eight creative domains, four communication channels, registry, processing, adapter families and output classes. It is not a copy of the private vault or its full registry. Edges represent conceptual dependencies or flow, not proof of an executed operation.

## Routing at a glance

```mermaid
flowchart LR
 C[Client] --> D[Discover and inspect]
 C --> P[Plan task]
 D --> P
 P --> V[Validate scope]
 V --> G[Privacy and resource gates]
 G --> J[Track job]
 J --> A[Approved adapter]
 A --> O[Artifact or citation]
 J --> E[Status and evidence]
 V --> B[Clarification or rejection]
```

1. A client discovers capabilities and inspects a route.
2. A task specification becomes a typed plan; validation checks scope and compatibility.
3. Privacy, path and resource checks gate execution. Authorized work is tracked as a job.
4. Approved adapters produce artifacts or library citations. Status, cancellation and evidence remain separate operations.
5. A rejected or ambiguous request returns a blocker or clarification rather than silently selecting a route.

## Interactive view

[Interactive topology source](index.html) — download and open in a browser to search, focus on a node, zoom and pan. The diagram does not require external services.

## Status

This public preview is explanatory, not an MCP server or a production release. The private implementation is being validated. No credentials, host bindings, model files or checkpoint links are included. Adapter availability is not guaranteed by the diagram.


## Live topology

[Open the interactive MCP topology](https://savladrian.github.io/artes-noesis-mcp-architecture-preview/) · Search, zoom, pan and inspect neighboring nodes.
