---
id: DU-FE-service-booking-launch-T05
title: Present Pro trial, downgrade and explicit purchase
external_key: DU-29
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-04
criteria:
- AC-06
blocked_by:
- DU-FE-service-booking-launch-T01
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68de119192a1fb874c91e
  cardUrl: https://trello.com/c/fzQQiGu7/29-du-29-present-pro-trial-downgrade-and-explicit-purchase
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 05991589c73481808d03407b8c117bb6daab7493c87b774615464f9c1752f05e
  draftContentHash: d2ce59ceb1295f0c575eec82edbe382b12153c47cd7d8fb002a074655034f3b6
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: fa4a398b65ea5362caa777c08b8c740d4381a4ae074610d77edc996d83d29eb6
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T05] Present Pro trial, downgrade and explicit purchase'
    managedContentHash: 05991589c73481808d03407b8c117bb6daab7493c87b774615464f9c1752f05e
  implementationReady: false
  cardName: '[DU-29] Present Pro trial, downgrade and explicit purchase'
  proposedManagedContentHash: 05991589c73481808d03407b8c117bb6daab7493c87b774615464f9c1752f05e
  publishedCardName: '[DU-29] Present Pro trial, downgrade and explicit purchase'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-29
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T05
  sha256: 1b1a75159825482952ff0ec9cb08a208ef0e37b081fc6939c8ca434c9cd0883c
  body_sha256: 5c8c9611f3965edec6d01f6fe17c2ebabfc0987030b932e4f804fa338fb18cf5
---

# [DU-29] Present Pro trial, downgrade and explicit purchase

Ticket ID: DU-29
Local reconciliation ID: DU-FE-service-booking-launch-T05
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-04
Acceptance criteria: AC-06
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Show backend trial dates, 90-day expiry, reminder status, automatic Free downgrade and explicit paid continuation. Explain approved Free/Pro entitlements and allowance; never request a trial card or auto-charge.

## Acceptance checklist

- [ ] AC-06 (US-04): Trial UI shows 90-day Pro, expiry reminders, automatic Free downgrade, and explicit paid continuation without automatic charging.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-25](https://trello.com/c/uwfR3JYz/25-du-25-discover-service-offerings-and-provider-trust).
- External prerequisite: Provider Plan/Subscription and Pro purchase projections; approved prices and lead allowances before provider beta.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- Trial start/expiry/downgrade; reminder status; explicit successful/failed purchase; stale state; no automatic charge; no invented price or allowance.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/fzQQiGu7/29-du-29-present-pro-trial-downgrade-and-explicit-purchase
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
