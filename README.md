# DecoUp Frontend

Structure only for the web application and landing-page scope of a mobile-first decor marketplace and decor/PC-assembly service-booking experience. Mobile planning now lives in sibling decoup-mb; its framework is not selected. The Spring Boot backend lives in the separate sibling repository.

## Layout

```text
.agents/skills/          AI Skill OS skills (pinned in .ai/lock.yaml) + project skills
.scratch/               discovery / unpublished Trello drafts
apps/web/               Next.js + TypeScript skeleton, no screens
apps/mobile/            README reservation, not an active workspace
packages/               contracts / api-client / web ui (empty exports)
docs/                   architecture, ADR, agent configuration and guide
AGENTS.md               canonical agent instructions
CONTEXT.md              product glossary
```

## Check the scaffold

Use Node 22 LTS (or another compatible LTS) and npm 10+. From this directory:

```sh
npm ci
npm run check
```

Checks validate types and module/package import rules. No root layout/page exists, so there is deliberately no dev/build command or runnable UI yet. No API calls, fake endpoints, credentials, BFF or business implementation.

## Agent skills

Skills come from the AI Skill OS (`ai-skills` CLI): `.ai/manifest.yaml` says what this repo wants, `.ai/lock.yaml` pins exact versions and hashes, and the managed block at the end of [AGENTS.md](AGENTS.md) lists them. Project skills (`$decoup-fe-to-spec`, `$decoup-fe-to-ticket`, `$mono-to-microservices`, `$decoup-fe-skillui`, `handoff`, plus the vendored `hallmark` and `impeccable`) live beside them in `.agents/skills/` and are edited here. Check or restore the installed copies with `ai-skills verify` / `ai-skills sync`; see the [Agent Skills Guide](docs/AGENT_SKILLS_GUIDE.md).

### Project-owned planning

Use `$decoup-fe-to-spec` for feature specs (items in `.ai/knowledge/requirements/`), then `$decoup-fe-to-ticket` for tickets (`.ai/knowledge/work/`). Planning settings: [planning.json](docs/agents/planning.json). See [the planning setup](docs/agents/project-planning.md) and [complete skill guide](docs/AGENT_SKILLS_GUIDE.md). Customize project skills here; AI Skill OS skills change only through `ai-skills update`.

### FE design additions

`$decoup-fe-skillui` extracts reference evidence (CLI execution deferred), `$hallmark` studies/designs/audits visual structure, and `$impeccable` provides shape/audit/polish and related commands through one skill. See [FE design workflow and caveats](docs/agents/frontend-design-skills.md). Installed in FE only; the vendored provider copies are recorded in external-skills-source.json. The shared spec reader's Skills view diagrams the optional FE design handoffs.

## Contributing

See [Git hooks, commit conventions, CI and the branch workflow](CONTRIBUTING.md).
