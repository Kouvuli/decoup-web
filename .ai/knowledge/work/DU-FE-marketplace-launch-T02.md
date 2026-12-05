---
id: DU-FE-marketplace-launch-T02
title: Submit eligible Price Offers
external_key: DU-18
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-02
criteria:
- AC-02
blocked_by:
- DU-FE-marketplace-launch-T01
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68d85d34ae70857cc5107
  cardUrl: https://trello.com/c/3J14Mzas/18-du-18-submit-eligible-price-offers
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 5722a9b69099cd7ac05167baf8160af98a09ad86db70b7842b6f0b7391b1a2e9
  draftContentHash: a23c41dbbb9b51603e165ae28086024c8cb5449bf97659c3bede4889656f268c
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: ca0caf1fd8ce34384118f530703ded2f5cb2b28263f56b1abeb7b1579a524e03
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T02] Submit eligible Price Offers'
    managedContentHash: 5722a9b69099cd7ac05167baf8160af98a09ad86db70b7842b6f0b7391b1a2e9
  implementationReady: false
  cardName: '[DU-18] Submit eligible Price Offers'
  proposedManagedContentHash: 5722a9b69099cd7ac05167baf8160af98a09ad86db70b7842b6f0b7391b1a2e9
  publishedCardName: '[DU-18] Submit eligible Price Offers'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-18
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T02
  sha256: a23b9fc151c5923f94f8bea4ceaa40b08d70bb3f98e1ce34c8ecebbc2a278074
  body_sha256: ae83379aa2326759d19e2290444a11db02860d909c4c029a215d7ab82c11315f
---

# [DU-18] Submit eligible Price Offers

Ticket ID: DU-18
Local reconciliation ID: DU-FE-marketplace-launch-T02
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-02
Acceptance criteria: AC-02
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Let an eligible signed-in Buyer submit a Price Offer and inspect authoritative outcomes without treating it as an auction.

## Acceptance checklist

- [ ] AC-02 (US-02): Make Price Offer appears only on eligible Listings and returns explicit accepted, rejected, expired, validation, and conflict outcomes.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-17](https://trello.com/c/g1SowcVu/17-du-17-browse-listings-and-seller-trust).
- External prerequisite: Price Offer commands/results, eligibility, expiry, idempotency and version/conflict contract; shared account/session integration.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. T03 owns the consolidated check.

## Expected acceptance evidence

- Eligible/ineligible action visibility; accepted/rejected/expired/invalid/conflict results; duplicate retry and session expiry.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/3J14Mzas/18-du-18-submit-eligible-price-offers
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
