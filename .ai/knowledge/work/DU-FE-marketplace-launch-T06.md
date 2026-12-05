---
id: DU-FE-marketplace-launch-T06
title: Open contextual marketplace chat and support
external_key: DU-22
feature: DU-FE-marketplace-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-05
criteria:
- AC-07
blocked_by:
- DU-FE-marketplace-launch-T01
- DU-FE-marketplace-launch-T03
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68da590da8e880b0f003c
  cardUrl: https://trello.com/c/F0Bd6oxn/22-du-22-open-contextual-marketplace-chat-and-support
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: e2b404e9f6056b3a8d1cf36a737f152637f71872356ada4f70efd34289e9d8fb
  draftContentHash: cfd3c4b811d78e5c9911b85965ef11778649d8697f51f316a9d696c6de948c92
  sourceHash: f575cde884738f4e6cfb85db67a78464bcda25ace3ff93d34c982304fec32473
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: e2ff2b4f14f1cd772bf252ae56e399602b2a2c827fed6d47d704a6274fe9d226
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md
    cardName: '[DU-FE-marketplace-launch-T06] Open contextual marketplace chat and support'
    managedContentHash: e2b404e9f6056b3a8d1cf36a737f152637f71872356ada4f70efd34289e9d8fb
  implementationReady: false
  cardName: '[DU-22] Open contextual marketplace chat and support'
  proposedManagedContentHash: e2b404e9f6056b3a8d1cf36a737f152637f71872356ada4f70efd34289e9d8fb
  publishedCardName: '[DU-22] Open contextual marketplace chat and support'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-22
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-marketplace-launch-T06
  sha256: 88dd501d27a52d0b8b0f117d4d4476ff18663fbb0df13adc606b7f9f7b425ad0
  body_sha256: a6f30671b2d724b2810349dd91cf603becb3003a181d2e4f20ae022ea8eaa6f5
---

# [DU-22] Open contextual marketplace chat and support

Ticket ID: DU-22
Local reconciliation ID: DU-FE-marketplace-launch-T06
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-marketplace-launch @ approved revision 3
Stories: US-05
Acceptance criteria: AC-07
Canonical source: ../decoup-specs/specs/frontend/DU-FE-marketplace-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-marketplace-launch.md

## Outcome

Compose Listing and Order chat through public module entrypoints, resolving context before loading messages. Provide a distinct support entry point.

## Acceptance checklist

- [ ] AC-07 (US-05): Chat opens in the correct Listing/Order context and support opens separately.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-17](https://trello.com/c/g1SowcVu/17-du-17-browse-listings-and-seller-trust), [DU-19](https://trello.com/c/N5W87xtk/19-du-19-place-a-one-seller-order-in-vnd).
- External prerequisite: Contextual Chat and Support authorization, message transport and recovery contracts.
- Companion source: ../decoup-specs/specs/backend/DU-BE-marketplace-order-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-marketplace-transaction-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Marketplace-wide constraint: AC-11 applies across all marketplace surfaces: no wallet/escrow claim, Buyer platform fee, posting fee, display-ad inventory or paid-placement controls. T03 owns the consolidated check.

## Expected acceptance evidence

- Correct Listing/Order context; context switch cannot leak messages; unauthorized context; recoverable send failure; support remains separate.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/F0Bd6oxn/22-du-22-open-contextual-marketplace-chat-and-support
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
