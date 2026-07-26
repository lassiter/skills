# Repo conventions

This repo holds agent skills. Each skill follows the [Agent Skills spec](https://agentskills.io):
a directory whose name matches its `SKILL.md` `name`, with optional `scripts/`,
`references/`, and `assets/`.

## Buckets

Skills live under `skills/<bucket>/<skill-name>/`:

- `engineering/` — code-focused skills. **Promoted.**
- `productivity/` — general workflow skills. **Promoted.**

Add `in-progress/` and `deprecated/` buckets later if needed; keep them **unpromoted**
(not in README or the plugin manifest).

## Promoting a skill

A promoted skill must appear in **all three** places:

1. `skills[]` in [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json) (path
   `./skills/<bucket>/<name>`).
2. The bucket index at `skills/<bucket>/README.md`, under **User-invoked** or
   **Model-invoked**.
3. A docs page at `docs/<bucket>/<name>.md`.

Unpromoted skills must appear in **none** of them.

## Versioning (Changesets, pnpm)

- Record every skill add/change/remove with `pnpm changeset`.
- On merge to `main`, the release workflow opens a "Version Packages" PR.
- Merging that PR runs `pnpm version`, which bumps `package.json`, regenerates
  `CHANGELOG.md`, and runs `scripts/sync-version.mjs`.
- **Version sync is essential:** `package.json` and `.claude-plugin/plugin.json` versions
  must match, because Claude Code uses the plugin version to notify users of updates.
  `sync-version.mjs` enforces this; don't hand-edit the plugin version.

## Authoring rules (from the spec)

- `name`: 1–64 chars, lowercase alphanumeric + hyphens, no leading/trailing/consecutive
  hyphens, must match the parent directory name.
- `description`: 1–1024 chars, non-empty; say what the skill does and when to use it.
- Keep `SKILL.md` under ~500 lines / ~5k tokens; push detail into `references/`.
- Keep file references one level deep from `SKILL.md`.

Copy [`skills/engineering/example-skill`](skills/engineering/example-skill/) to bootstrap
a new skill. Validate with `npx skills-ref@latest validate ./skills/<bucket>/<name>`.
