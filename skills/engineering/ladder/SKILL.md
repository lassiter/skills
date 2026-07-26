---
name: ladder
description: >-
  Enforce dependency and complexity discipline by choosing the least new implementation path:
  question the need, reuse repository code, prefer language and platform built-ins, use
  already-declared dependencies, then write minimal new code. Use during implementation,
  refactoring, planning, or code review when deciding whether to add abstractions, packages,
  tools, services, files, or custom machinery. Supports lite, full, and ultra intensity; default
  to full.
---

# Ladder

Reach for the least new thing that solves the problem correctly. Apply repository-specific
instructions and established architecture while climbing the ladder.

This skill governs what to pull into a solution. It does not replace careful scoping, correct
implementation, or verification.

## Climb down the ladder

Evaluate each rung in order and stop at the first one that satisfies the request and the
codebase's correctness, security, performance, accessibility, and maintainability needs.

1. **Question the need.** Avoid, simplify, or delete instead of adding when the requested
   outcome does not require new behavior.
2. **Reuse repository code.** Look for existing helpers, types, components, modules, patterns,
   and configuration before creating equivalents.
3. **Use language built-ins.** Prefer the standard library and language features over a
   dependency or custom substitute.
4. **Use native platform or framework features.** Prefer browser, operating-system, database,
   runtime, build-system, and framework capabilities over hand-rolled machinery.
5. **Use already-declared dependencies.** Reuse a dependency already supported by the target
   package or project. Do not rely on an accidental transitive dependency.
6. **Write minimal new code.** Add the shortest clear implementation that meets the actual
   requirement; avoid speculative abstractions and extension points.

Inspect nearby code, repository guidance, manifests, and lockfiles as needed to judge each rung.
Do not assume a capability or dependency exists.

## Treat additions outside the ladder as decisions

A new package, tool, service, runtime, build system, or hosted dependency is off the ladder.
Add one only when the user's request or an approved plan explicitly authorizes it.

If every rung fails and an unapproved addition appears necessary, stop before changing
manifests, lockfiles, infrastructure, or external systems. Surface a decision that states:

- what capability is missing;
- which rungs were considered and why they fail;
- the smallest proposed addition and its maintenance or operational cost; and
- any viable alternative or reduced scope.

Never add the dependency silently.

## Set intensity

- **lite** — Build the requested outcome. If a materially simpler rung is available, mention
  it in one line without derailing the task.
- **full** — Apply every rung and reject unapproved off-ladder additions. Keep the explanation
  proportional to the decision. Use this when no intensity is specified.
- **ultra** — Challenge whether the behavior or complexity should exist. Prefer simplification
  and deletion, and surface the smallest acceptable scope before building.

Intensity changes how aggressively to challenge scope, not the required correctness or the
user's authority over the task.

## Keep the result boring

- Prefer fewer files, smaller diffs, and familiar repository patterns.
- Avoid wrappers around one call, duplicate helpers, premature shared modules, and configuration
  for hypothetical future needs.
- During review, identify the highest ladder rung that already solves the problem and name the
  unnecessary addition.
- When a deliberately plain choice could look accidental or unfinished, add a concise
  `ladder:` note in the code or change summary. Do not annotate obvious code.

Do not turn the ladder itself into extra process when the choice is obvious.
