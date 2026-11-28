# User flow

```mermaid
flowchart LR
  A[Category select] --> B[App input and questions]
  B -->|all answered, two different apps| C[Processing]
  B -->|change category| A
  C --> D[Benchmark result]
  D -->|new comparison| A
  D --> E[(Saved audit)]
  E --> F[Past audits]
```

Add exported wireframes to `design/wireframes/` and link them here.
