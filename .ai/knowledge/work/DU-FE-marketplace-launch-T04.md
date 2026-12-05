---
id: DU-FE-marketplace-launch-T04
title: Track payment and fulfillment; cancel eligible Orders
external_key: DU-20
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-04
criteria:
- AC-05
blocked_by:
- DU-FE-marketplace-launch-T03
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68d9731e9d4a938d8e3b3
  cardUrl: https://trello.com/c/mxVKoFOo/20-du-20-track-payment-and-fulfillment-cancel-eligible-orders
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 4bb464e1e1af0d197ee3c1e24a7f9c610cbec690cd41aec5837216c4bcd7fe32
  draftContentHash: 892eae71ecb0ba2da422a6d0af751876c1955c85958f8b8f612dc3afe08c3e32
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 63f6cb450d55f0c08f0e82acf0ca34a3a07a0ad2e3e8938ef30b29674099bb2c
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T04] Track payment and fulfillment; cancel eligible Orders'
    managedContentHash: 4bb464e1e1af0d197ee3c1e24a7f9c610cbec690cd41aec5837216c4bcd7fe32
  implementationReady: false
  cardName: '[DU-20] Track payment and fulfillment; cancel eligible Orders'
  proposedManagedContentHash: 4bb464e1e1af0d197ee3c1e24a7f9c610cbec690cd41aec5837216c4bcd7fe32
  publishedCardName: '[DU-20] Track payment and fulfillment; cancel eligible Orders'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-20
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T04
  sha256: d86d341f351f8c17559719b8e0d36d4cd229a4925aee1d0c61bee337ba5164e4
  body_sha256: 4869f51946a083f3ec7cdc848ed4b43e5536a6492948911f9641b1e31ff7f0ff
---

# [DU-20] Track payment and fulfillment; cancel eligible Orders

Ticket ID: DU-20
Local reconciliation ID: DU-FE-marketplace-launch-T04
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-04
Acceptance criteria: AC-05
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Present authoritative payment/COD, shipment/pickup and completion state. Offer cancellation before carrier handover and route later eligible problems to the return/dispute journey.

## Acceptance checklist

- [ ] AC-05 (US-04): Cancellation is offered before carrier handover and later eligible problems use the return/dispute flow.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-19](https://trello.com/c/N5W87xtk/19-du-19-place-a-one-seller-order-in-vnd).
- External prerequisite: Order, Payment and Shipment projections plus cancellation eligibility/action and regional return-policy presentation.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. T03 owns the consolidated check.

## Expected acceptance evidence

- Pending/failed/expired payment and confirmed COD; delayed/stale shipment state; cancellation either side of handover; rejected cancellation; later problem entry point.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/mxVKoFOo/20-du-20-track-payment-and-fulfillment-cancel-eligible-orders
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
