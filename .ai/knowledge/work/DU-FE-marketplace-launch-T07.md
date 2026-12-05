---
id: DU-FE-marketplace-launch-T07
title: Submit and moderate marketplace Reviews
external_key: DU-23
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-05
criteria:
- AC-08
blocked_by:
- DU-FE-marketplace-launch-T04
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68daeae64e9189d4b45d1
  cardUrl: https://trello.com/c/NlMTl1UQ/23-du-23-submit-and-moderate-marketplace-reviews
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: a8f9b634e2d20112cf861e93a2b205036c91a0d8e52fc69f40d513f6ae32c190
  draftContentHash: a70b6613851d4c0587b3223f599ab386a8c2ab09308248a1860c1b199d29bb81
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 7f72d7e86ebf8e8f5a833b299a45210bc03e3d42934acd496a9c3e493a9d9b8b
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T07] Submit and moderate marketplace Reviews'
    managedContentHash: a8f9b634e2d20112cf861e93a2b205036c91a0d8e52fc69f40d513f6ae32c190
  implementationReady: false
  cardName: '[DU-23] Submit and moderate marketplace Reviews'
  proposedManagedContentHash: a8f9b634e2d20112cf861e93a2b205036c91a0d8e52fc69f40d513f6ae32c190
  publishedCardName: '[DU-23] Submit and moderate marketplace Reviews'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-23
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T07
  sha256: cb9838da2a3fbe46c1cc40a870838786786197ec271fc6e543c1c40f060c66a0
  body_sha256: 4928000fbb4d5200a866ee2977f7dad901d5255ee6d538fc907e6e1b1a00b723
---

# [DU-23] Submit and moderate marketplace Reviews

Ticket ID: DU-23
Local reconciliation ID: DU-FE-marketplace-launch-T07
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-05
Acceptance criteria: AC-08
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Present eligible delivered-Order-item Reviews, one Buyer edit, one public Seller response, reporting and moderation state. Render backend rating projections after removal.

## Acceptance checklist

- [ ] AC-08 (US-05): Eligible Review UI enforces the 30-day window, one Buyer edit, one public Seller response, reporting, and removed-rating behavior.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-20](https://trello.com/c/mxVKoFOo/20-du-20-track-payment-and-fulfillment-cancel-eligible-orders).
- External prerequisite: Review eligibility/deadline, content/media, edit/response/report commands and moderated rating projection.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. T03 owns the consolidated check.

## Expected acceptance evidence

- One Review per eligible item; 30-day boundary; single Buyer edit and Seller response; unauthorized actions; reported/removed states and updated rating.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/NlMTl1UQ/23-du-23-submit-and-moderate-marketplace-reviews
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
