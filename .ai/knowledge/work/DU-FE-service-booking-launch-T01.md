---
id: DU-FE-service-booking-launch-T01
title: Discover service Offerings and Provider trust
external_key: DU-25
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-01
criteria:
- AC-01
- AC-10
blocked_by: []
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68dbf49a5cdebd24bd864
  cardUrl: https://trello.com/c/uwfR3JYz/25-du-25-discover-service-offerings-and-provider-trust
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: bd9029b0c9be5a126c0f6e983699d378910aa721e06b681dd33fdaf646fcd679
  draftContentHash: 401cf1f36e9bb2b4807743d6a69db34c1bebd4288ae564187fc2a369b7436089
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 3d23a0e9b051dabf09d975367c7329d4b8ff58aeaf994e9d0e4f26e59608c507
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T01] Discover service Offerings and Provider trust'
    managedContentHash: bd9029b0c9be5a126c0f6e983699d378910aa721e06b681dd33fdaf646fcd679
  implementationReady: false
  cardName: '[DU-25] Discover service Offerings and Provider trust'
  proposedManagedContentHash: bd9029b0c9be5a126c0f6e983699d378910aa721e06b681dd33fdaf646fcd679
  publishedCardName: '[DU-25] Discover service Offerings and Provider trust'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-25
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T01
  sha256: ded900315c22a9b6ef8b6541a4cea960b569d2a04f0d793b203d853843b21732
  body_sha256: 151c96e32498007417c7768985d98742650599711767e362c0c5dde659f18663
---

# [DU-25] Discover service Offerings and Provider trust

Ticket ID: DU-25
Local reconciliation ID: DU-FE-service-booking-launch-T01
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-01
Acceptance criteria: AC-01, AC-10
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Deliver public Provider/Offering discovery with fixed-package scope, range assumptions or quote-required pricing and precise verification claims. Add only the web routing needed for this journey; reuse the app shell if already present.

## Acceptance checklist

- [ ] AC-01 (US-01): Offering UI displays only fixed package, assumption-based range, or quote-required pricing with its required scope/assumptions.
- [ ] AC-10 (US-01): Verification indicators describe approved claims without exposing private evidence or promising quality.

## Implementation boundaries and prerequisites

- Local dependencies: none.
- External prerequisite: Provider public-summary, Offering/pricing and discovery read projections.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- All three pricing modes; bare starting price/open-to-offers absent; public contact and identity evidence absent; no verification quality guarantee.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/uwfR3JYz/25-du-25-discover-service-offerings-and-provider-trust
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
