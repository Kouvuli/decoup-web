---
id: DU-FE-marketplace-launch-T05
title: Resolve returns and disputes with private evidence
external_key: DU-21
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-04
criteria:
- AC-05
- AC-06
blocked_by:
- DU-FE-marketplace-launch-T04
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68d9ec629fa2c63787f44
  cardUrl: https://trello.com/c/7sBQnuGq/21-du-21-resolve-returns-and-disputes-with-private-evidence
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: f2b4050698db21ea24d7b9695e8c80811e5d5d72ceb28891954bc876fd3e2440
  draftContentHash: a5e727ad76a6f5fa0c9ce7b60d41bc51ddc77459e6a667cb57d8debe59c76b77
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 596c5f25ef065e8b4d143ed9f9a74d275f29f665f6f6ada9f8e427104b0bd025
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T05] Resolve returns and disputes with private evidence'
    managedContentHash: f2b4050698db21ea24d7b9695e8c80811e5d5d72ceb28891954bc876fd3e2440
  implementationReady: false
  cardName: '[DU-21] Resolve returns and disputes with private evidence'
  proposedManagedContentHash: f2b4050698db21ea24d7b9695e8c80811e5d5d72ceb28891954bc876fd3e2440
  publishedCardName: '[DU-21] Resolve returns and disputes with private evidence'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-21
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T05
  sha256: 6051fde400030145392cad9b6d1309f4369ac4db48032d52619ca962de02a9ec
  body_sha256: 6508d60d922ff9dcdb715e1ac94665d6311d687aef8ef241ae7f2ba0046c3b50
---

# [DU-21] Resolve returns and disputes with private evidence

Ticket ID: DU-21
Local reconciliation ID: DU-FE-marketplace-launch-T05
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-04
Acceptance criteria: AC-05, AC-06
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Let Buyer and Seller use authorized return/refund/dispute actions, submit scoped unboxing or condition/packing/serial evidence, and inspect the authoritative outcome. Explain evidence access before upload.

## Acceptance checklist

- [ ] AC-05 (US-04): Cancellation is offered before carrier handover and later eligible problems use the return/dispute flow.
- [ ] AC-06 (US-04): Buyer and Seller can submit their allowed evidence and see an authoritative outcome without seeing the other party's private evidence improperly.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-20](https://trello.com/c/mxVKoFOo/20-du-20-track-payment-and-fulfillment-cancel-eligible-orders).
- External prerequisite: Return/dispute commands, secured media upload/access, bilateral evidence visibility and authorized outcomes.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. T03 owns the consolidated check.

## Expected acceptance evidence

- Both actors upload permitted evidence; unrelated/private evidence denied; upload failure/retry; return-and-refund, partial refund, refund without return and denial; no client-authored outcome.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/7sBQnuGq/21-du-21-resolve-returns-and-disputes-with-private-evidence
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
