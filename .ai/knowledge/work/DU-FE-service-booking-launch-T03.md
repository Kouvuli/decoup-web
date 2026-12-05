---
id: DU-FE-service-booking-launch-T03
title: Accept redacted leads and restore allowance
external_key: DU-27
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-03
criteria:
- AC-03
- AC-04
blocked_by:
- DU-FE-service-booking-launch-T02
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68dd3de280c60945b3604
  cardUrl: https://trello.com/c/Fo4Av7WK/27-du-27-accept-redacted-leads-and-restore-allowance
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 6bcea6f6067c74ea95e0dceffc10e7757e932e9f07e5cde1e2fef7b71ccee7de
  draftContentHash: e4f58e5aea029d617534ef4f29a0601335daa0f0f746e4db722579635a0bd11a
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 2e3c674daad9ccb696a120962b77b52256f61ef61e414fc4c7132962fc1f4358
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T03] Accept redacted leads and restore allowance'
    managedContentHash: 6bcea6f6067c74ea95e0dceffc10e7757e932e9f07e5cde1e2fef7b71ccee7de
  implementationReady: false
  cardName: '[DU-27] Accept redacted leads and restore allowance'
  proposedManagedContentHash: 6bcea6f6067c74ea95e0dceffc10e7757e932e9f07e5cde1e2fef7b71ccee7de
  publishedCardName: '[DU-27] Accept redacted leads and restore allowance'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-27
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T03
  sha256: a080dffa9c8c37eae4c3ce68fdac0e1e1571c097967d48866af1ffc98647a149
  body_sha256: 9dffef48d175ceb9de7442015505a90814a7cbecd3aea9b99b3215596a6a22d0
---

# [DU-27] Accept redacted leads and restore allowance

Ticket ID: DU-27
Local reconciliation ID: DU-FE-service-booking-launch-T03
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-03
Acceptance criteria: AC-03, AC-04
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Show Providers redacted Request details; consume allowance only on authoritative acceptance and reveal contact only to matched parties. Explain external negotiation/payment and lack of service-payment, refund or dispute protection. Reflect invalid/spam/duplicate allowance restoration once.

## Acceptance checklist

- [ ] AC-03 (US-03): A Provider sees redacted details before acceptance consumes allowance and successful acceptance reveals contact only to matched parties.
- [ ] AC-04 (US-03): Invalid, spam, or duplicate Request outcomes communicate restored allowance without double credit.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-26](https://trello.com/c/eosTPdgV/26-du-26-send-a-qualified-request-to-one-provider).
- External prerequisite: Redacted Request, Lead acceptance, allowance and matched-party contact authorization contracts.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- Before/after contact visibility; unrelated actor blocked; stale/duplicate acceptance; exhausted allowance; ineligible Provider; invalid/spam/duplicate restoration without double credit.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/Fo4Av7WK/27-du-27-accept-redacted-leads-and-restore-allowance
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
