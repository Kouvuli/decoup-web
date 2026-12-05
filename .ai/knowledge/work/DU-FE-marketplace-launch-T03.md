---
id: DU-FE-marketplace-launch-T03
title: Place a one-Seller Order in VND
external_key: DU-19
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-03
criteria:
- AC-03
- AC-04
- AC-11
blocked_by:
- DU-FE-marketplace-launch-T01
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68d8d5bf1393605495b89
  cardUrl: https://trello.com/c/N5W87xtk/19-du-19-place-a-one-seller-order-in-vnd
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 7ee20d861577facc6942c270123dc244d0cea75913e77cbcefa16fc1f85d64d4
  draftContentHash: b4e0e207d21110536009323b4c8c844c680d3e76d371717d9299d244bd90658e
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: d78909d7bf0cdd91e2578793b468d35302eb929dc5dc1ab25dbcc9ef02201da4
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T03] Place a one-Seller Order in VND'
    managedContentHash: 7ee20d861577facc6942c270123dc244d0cea75913e77cbcefa16fc1f85d64d4
  implementationReady: false
  cardName: '[DU-19] Place a one-Seller Order in VND'
  proposedManagedContentHash: 7ee20d861577facc6942c270123dc244d0cea75913e77cbcefa16fc1f85d64d4
  publishedCardName: '[DU-19] Place a one-Seller Order in VND'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-19
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T03
  sha256: 0b7f36c1c82fe582d0bc033e6245cfacff95fc7f8c5d14837b1d41e8d4e18b92
  body_sha256: 8967ad1ecc02c44d78a555865340c89e9c03f6db8152aa2253a751f5a76e4d89
---

# [DU-19] Place a one-Seller Order in VND

Ticket ID: DU-19
Local reconciliation ID: DU-FE-marketplace-launch-T03
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-03
Acceptance criteria: AC-03, AC-04, AC-11
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Deliver cart and checkout with explicit VND totals, one Seller, authorized payment/COD and fulfillment choices, and atomic placement-result handling. Preserve useful cart context on inventory loss; include the shared account gate at the transaction entry point.

## Acceptance checklist

- [ ] AC-03 (US-03): Cart does not promise reservation; `Place Order` handles unavailable inventory without showing a successful Order.
- [ ] AC-04 (US-03): Checkout accepts one Seller and displays explicit VND totals plus only authorized payment, COD, and fulfillment methods.
- [ ] AC-11 (US-03): UI contains no wallet/escrow claim, Buyer platform fee, mandatory posting fee, display-ad inventory, or paid-placement control.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-17](https://trello.com/c/g1SowcVu/17-du-17-browse-listings-and-seller-trust).
- External prerequisite: Order placement and inventory-conflict results, authoritative totals and payment/fulfillment eligibility; account/session contract.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. T03 owns the consolidated check.

## Expected acceptance evidence

- Mixed Sellers blocked; cart never reserves; inventory race creates no success screen; price revalidation; COD eligibility/exclusions; duplicate placement recovery; no prohibited fee or wallet/escrow claims.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/N5W87xtk/19-du-19-place-a-one-seller-order-in-vnd
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
