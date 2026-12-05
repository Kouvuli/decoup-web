---
id: DU-FE-service-booking-launch-T04
title: Record lead outcomes and open contextual messaging
external_key: DU-28
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-05
criteria:
- AC-05
blocked_by:
- DU-FE-service-booking-launch-T03
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68dd9dd1946d401505296
  cardUrl: https://trello.com/c/YTyKoY3O/28-du-28-record-lead-outcomes-and-open-contextual-messaging
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 5b6b4be8025abf22dbd802400ce9fddea8fff0c4eeb605aaf60358c7fd331f50
  draftContentHash: 08ebe29addf412c9bea7cdd0929698dbad16f0f4bab898fa9e6b910bf188f956
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: e55e3314ba777605801d3b2b85b9dee6e4a5262c4d887bc18c5a25657ae9f85a
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T04] Record lead outcomes and open contextual messaging'
    managedContentHash: 5b6b4be8025abf22dbd802400ce9fddea8fff0c4eeb605aaf60358c7fd331f50
  implementationReady: false
  cardName: '[DU-28] Record lead outcomes and open contextual messaging'
  proposedManagedContentHash: 5b6b4be8025abf22dbd802400ce9fddea8fff0c4eeb605aaf60358c7fd331f50
  publishedCardName: '[DU-28] Record lead outcomes and open contextual messaging'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-28
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T04
  sha256: 01a33a45fd731589e5409f8e5fba94e9206a59e536bd0ba16817271a543fe49a
  body_sha256: 0121671304c28481d7920d16ab08996495c4bcbe0db33563b60a3d3528a2d5d8
---

# [DU-28] Record lead outcomes and open contextual messaging

Ticket ID: DU-28
Local reconciliation ID: DU-FE-service-booking-launch-T04
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-05
Acceptance criteria: AC-05
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Render only backend-authorized submitted/accepted/contact-shared/hired/not-hired/completed/cancelled state and actions. Compose service-context chat/basic messaging without implying a Booking or protected transaction.

## Acceptance checklist

- [ ] AC-05 (US-05): Lead UI uses only approved outcomes and never calls the result a Booking or protected service transaction.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-27](https://trello.com/c/Fo4Av7WK/27-du-27-accept-redacted-leads-and-restore-allowance).
- External prerequisite: Actor-authorized Lead Outcome and contextual Chat contracts, including authorized contact visibility.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- Allowed/rejected/stale outcome changes; hired/completed distinction; correct Offering/Request/Lead chat context; recovery; no Booking, deposit, milestone or payment-protection language.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/YTyKoY3O/28-du-28-record-lead-outcomes-and-open-contextual-messaging
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
