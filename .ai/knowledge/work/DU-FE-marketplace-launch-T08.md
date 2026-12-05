---
id: DU-FE-marketplace-launch-T08
title: Report Listings and appeal moderation
external_key: DU-24
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-01
criteria:
- AC-10
blocked_by:
- DU-FE-marketplace-launch-T01
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68db706244eb9628ba741
  cardUrl: https://trello.com/c/YYs3JJzi/24-du-24-report-listings-and-appeal-moderation
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 279202c9c644f30e57454c34ac1751988c19432d851d6c0583f4ab3d20528724
  draftContentHash: fd7ce34464a833172bafc47f5fb4b126ed66114de3607a2072746e2b9330bb22
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 16abe19b22d71dda783a59e1d1fcb8ca14a443443ecddfa49a88fb374b9a640e
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T08] Report Listings and appeal moderation'
    managedContentHash: 279202c9c644f30e57454c34ac1751988c19432d851d6c0583f4ab3d20528724
  implementationReady: false
  cardName: '[DU-24] Report Listings and appeal moderation'
  proposedManagedContentHash: 279202c9c644f30e57454c34ac1751988c19432d851d6c0583f4ab3d20528724
  publishedCardName: '[DU-24] Report Listings and appeal moderation'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-24
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T08
  sha256: 2c2fa058b41568df04d483e7c018ee95dee0806db0074f1bc296d6c316326eb7
  body_sha256: b97de50407a8ed2ca9261adb7ae621a67e0dabf7d56383b9d0b3415b8903dfbd
---

# [DU-24] Report Listings and appeal moderation

Ticket ID: DU-24
Local reconciliation ID: DU-FE-marketplace-launch-T08
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-01
Acceptance criteria: AC-10
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Expose authorized Listing reporting and Seller evidence-based appeal, with explicit moderation/removal state for prohibited or materially misleading goods.

## Acceptance checklist

- [ ] AC-10 (US-01): Listing report/appeal UI exposes authorized moderation states for prohibited or misleading goods.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-17](https://trello.com/c/g1SowcVu/17-du-17-browse-listings-and-seller-trust).
- External prerequisite: Listing report/appeal commands, reason taxonomy, secured evidence and regional moderation projection.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. T03 owns the consolidated check.

## Expected acceptance evidence

- Prohibited/misleading report; permitted Seller appeal; unauthorized attempt; pending/removed/appeal outcome; private evidence access.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/YYs3JJzi/24-du-24-report-listings-and-appeal-moderation
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
