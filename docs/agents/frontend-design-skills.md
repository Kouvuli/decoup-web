# FE design flow

SkillUI provides reference evidence and Impeccable owns the web design workflow. Installation does not authorize building a screen.

## Flow

1. When a user supplies a reference website, repository or local frontend, use `$decoup-fe-skillui` to extract bounded design evidence. A reference is not permission to clone pixels or proprietary assets.
2. Give the reviewed evidence to `$impeccable shape <surface>` for UX and design decisions. Reuse CONTEXT.md, ADRs and canonical spec facts; do not invent product truth to populate PRODUCT.md.
3. Record agreed requirements/design in `$decoup-fe-to-spec`, approve the exact revision, then `$decoup-fe-to-ticket`.
4. For an explicitly requested implementation ticket, use implement/tdd for behavior and Impeccable for design direction. It does not override an approved brief, established design, accessibility or repo boundaries.
5. After code exists, use `impeccable audit/critique`, apply only agreed fixes, and use `impeccable polish` only when refinement is requested. Finish with code-review and acceptance evidence.

These are suggested handoffs, not a chain of automatic commands. The design skills allow matching-task selection/direct invocation according to their installed metadata; the manual spec/ticket workflows remain manual. No design skill runs in the background.

## Ownership and updating

- Matt's source inventory stays in skills-source.json; his files are unchanged.
- Impeccable is an unchanged pinned third-party skill folder recorded in external-skills-source.json. Read its SKILL.md and adjacent references. Customize through a separately named project-owned adaptation, not the original.
- decoup-fe-skillui is project-owned and registered in local-skills.json. Edit its SKILL.md directly.
- The Matt updater must preserve Impeccable, SkillUI's adapter, external-skills-source.json and their setup choices. Updating either provider is a separate requested review, not part of updating Matt's repository.

## Runtime and side effects

SkillUI has no upstream SKILL.md at the inspected revision. The adapter is installed, not the CLI. The reviewed CLI version is 1.3.4. Its default generated-skill branch installs globally into ~/.claude/skills, so the adapter always uses a temporary output directory with --format design-md --no-skill. No extraction, CLI install or browser download was run during setup.

Impeccable is now one consolidated skill, not 23 separately installed skills. Its subcommands and supporting references are included. The bundled launcher may download an engine binary or reuse a cached/PATH binary on first use; inspect/approve runtime acquisition and verify the actual version before execution. Pinning the skill commit alone does not pin whichever cached executable it may find. No launcher, native hooks, browser extension, pin shortcut or live bridge was activated here. Request those capabilities separately if needed. Do not run a broad installer that edits other harnesses or global locations.

Impeccable can be read without invoking an external API. Its optional asset/browser/runtime workflows still need available tools and appropriate authorization; never claim unavailable checks passed. Honor the active host's browser-testing rules.

## Document authority

AGENTS.md remains the canonical agent instruction file. Canonical feature requirements and HLD/LLD/data modelling stay in decoup-specs. PRODUCT.md may summarize agreed product context and DESIGN.md may document agreed visual conventions, but neither silently replaces accepted specs/ADRs. Source studies are evidence, not project policy. No PRODUCT.md, DESIGN.md or mock UI was manufactured during this installation.

## Installation verification

Impeccable and the SkillUI adapter validate, and the Impeccable snapshot matches its recorded upstream revision. Matt's existing 21 skill folders are unchanged. Impeccable's launcher executable permission matches its source Git mode; it was not run during setup.

### Pinned source links

- [SkillUI source](https://github.com/amaancoderx/npxskillui/tree/bc913a8d3503d6b2a683e4a3ac04ffe7304ac510)
- [Impeccable Codex skill](https://github.com/pbakaus/impeccable/tree/831cabee8b4bc1a2b66e5ae22003e9a19b57d464/.agents/skills/impeccable)
