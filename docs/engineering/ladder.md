# ladder

Dependency and complexity discipline for choosing the least new implementation path that solves
a problem correctly.

- **Bucket:** engineering
- **Source:** [`skills/engineering/ladder`](../../skills/engineering/ladder/)
- **Invocation:** model-invoked during implementation, refactoring, planning, and code review;
  may also be invoked explicitly with an intensity.

## What it's for

Use `ladder` when deciding whether code, an abstraction, a package, a tool, or a service needs to
be added. It checks the options in this order:

1. Question the need.
2. Reuse repository code.
3. Use language built-ins.
4. Use native platform or framework features.
5. Use already-declared dependencies.
6. Write minimal new code.

New external dependencies are a separate, explicit decision when the task or approved plan has
not already authorized them.

## Intensity

- **lite:** Complete the request and briefly note a materially simpler path.
- **full:** Enforce every rung and reject unapproved additions. This is the default.
- **ultra:** Challenge the requirement and prefer simplification or deletion.
