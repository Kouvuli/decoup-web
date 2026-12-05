---
id: DU-FE-marketplace-launch-T01
title: Browse Listings and Seller trust
external_key: DU-17
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-01
criteria:
- AC-01
- AC-09
blocked_by: []
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68d7f9d33e17adfb27ac0
  cardUrl: https://trello.com/c/g1SowcVu/17-du-17-browse-listings-and-seller-trust
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 48828e085f234036027ba88d56d2dcff437d42c85f6d7a2b724aab709d9d4a85
  draftContentHash: 2ab803090f86eae7c534f0629050289e2b0dba8ccc717b90b0c4a87b84d93d0d
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 210fe030330a90bd033e4d1b2264e9abd3283eaa5785b5a0484b5ba7b47f7dfb
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T01] Browse Listings and Seller trust'
    managedContentHash: 48828e085f234036027ba88d56d2dcff437d42c85f6d7a2b724aab709d9d4a85
  implementationReady: false
  cardName: '[DU-17] Browse Listings and Seller trust'
  proposedManagedContentHash: 48828e085f234036027ba88d56d2dcff437d42c85f6d7a2b724aab709d9d4a85
  publishedCardName: '[DU-17] Browse Listings and Seller trust'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-17
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T01
  sha256: e6714734e1e10e7a801c4b2cf95cccf245d2d820c0996df2ed8cf3c91bf625f9
  body_sha256: 002e7336f1598381fa83c5800bd38c5b6efdcc55cf9187c6b4fad18413a40e81
---

# [DU-17] Browse Listings and Seller trust

Ticket ID: DU-17
Local reconciliation ID: DU-FE-marketplace-launch-T01
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-01
Acceptance criteria: AC-01, AC-09
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Deliver the first runnable web entry point and public Listing/detail journey with fixed price, condition, inventory basis, fulfillment and approved Seller trust summaries. Explain unavailable/removed states and keep identity evidence private.

## Acceptance checklist

- [ ] AC-01 (US-01): A public visitor can inspect approved Listing, condition, inventory basis, Seller trust summary, and fulfillment without signing in.
- [ ] AC-09 (US-01): Verification indicators state what was verified without exposing evidence or promising quality.

## Implementation boundaries and prerequisites

- Local dependencies: none.
- External prerequisite: Listing, Seller public-summary and fulfillment read projections.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. DU-19 owns the consolidated check.

## Expected acceptance evidence

- Anonymous browsing; new/used versus single/stocked inventory; unavailable/removed Listing; private fields absent; precise verification wording.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/g1SowcVu/17-du-17-browse-listings-and-seller-trust
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
