# skills

Skills transplanted straight from my projects or adapted from other */skills repos.

Each skill follows the [Agent Skills spec](https://agentskills.io): a directory with a
`SKILL.md` (YAML frontmatter + instructions) plus optional `scripts/`, `references/`, and
`assets/`.

## Install

**As a Claude Code plugin (managed, auto-updating):**

```
/plugin marketplace add lassiter/skills
/plugin install lassiter-skills@lassiter
```

**Editable (copy skills into your project):**

```bash
npx skills@latest add lassiter/skills
```

## Skills

### Engineering

- [example-skill](skills/engineering/example-skill/) — template demonstrating the skill
  layout; copy it to bootstrap a new skill.
- [ladder](skills/engineering/ladder/) — choose the least new dependency and complexity needed
  for an implementation, refactor, plan, or review.

### Productivity

_(none yet)_

## Credits

| Source | Affected skill | Notes |
| --- | --- | --- |
| [`ponytail`](https://github.com/DietrichGebert/ponytail) by Dietrich Gebert | `ladder` | Inspiration for the least-new-thing approach. |

## Contributing

See [`AGENTS.md`](AGENTS.md) for repo conventions: buckets, the promotion triad
(plugin manifest + bucket README + docs page), version sync, and authoring rules. Record
changes with `pnpm changeset`.
