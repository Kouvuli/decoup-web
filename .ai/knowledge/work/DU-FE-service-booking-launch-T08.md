---
id: DU-FE-service-booking-launch-T08
title: Review completed DecoUp leads
external_key: DU-32
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-05
criteria:
- AC-09
blocked_by:
- DU-FE-service-booking-launch-T04
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68dfa3a513684f10acc5e
  cardUrl: https://trello.com/c/BSvvd4Nr/32-du-32-review-completed-decoup-leads
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 61d4ee0b63408322f36dcbc81cca12cd82d6a2c168cf5503cb10b9557a7ade87
  draftContentHash: 13c442662ec6e1eadfc05f41a95b75b936ceea56b8ef7b5b4cd7acefe8aea1f5
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 9f0b4ea733811d9f3f7690583ecc55cc2765bd6ee68bdbcf5c730d38bea60dd3
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T08] Review completed DecoUp leads'
    managedContentHash: 61d4ee0b63408322f36dcbc81cca12cd82d6a2c168cf5503cb10b9557a7ade87
  implementationReady: false
  cardName: '[DU-32] Review completed DecoUp leads'
  proposedManagedContentHash: 61d4ee0b63408322f36dcbc81cca12cd82d6a2c168cf5503cb10b9557a7ade87
  publishedCardName: '[DU-32] Review completed DecoUp leads'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-32
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T08
  sha256: 43dfd15cdfb60028c4cec0278f45b6d5f67bf4d48cf2fe5e9d54f5985d5e6594
  body_sha256: 39c07ede36764d0cc29bdb66048817316c7f3fde76f929da73f7268dd814162f
---

# [DU-32] Review completed DecoUp leads

Ticket ID: DU-32
Local reconciliation ID: DU-FE-service-booking-launch-T08
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-05
Acceptance criteria: AC-09
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Deliver eligible service Reviews labelled Verified DecoUp lead, one Customer edit and one Provider response with seven-day edit windows, reporting and moderation-aware ratings. Keep marketplace reputation separate.

## Acceptance checklist

- [ ] AC-09 (US-05): Eligible Review UI shows verified-lead wording, 30-day submission, one seven-day Customer edit, one seven-day Provider response, reporting, and removed-rating behavior.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-28](https://trello.com/c/YTyKoY3O/28-du-28-record-lead-outcomes-and-open-contextual-messaging).
- External prerequisite: Accepted/hired/completed eligibility, deadlines, Review/media/edit/response/report and rating contracts.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- 30-day submission; seven-day single Customer edit and Provider-response edit boundary; ineligible lead; one response; removed rating; no verified-transaction claim.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/BSvvd4Nr/32-du-32-review-completed-decoup-leads
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
