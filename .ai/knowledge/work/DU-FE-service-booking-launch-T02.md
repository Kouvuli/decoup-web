---
id: DU-FE-service-booking-launch-T02
title: Send a qualified Request to one Provider
external_key: DU-26
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-02
criteria:
- AC-02
blocked_by:
- DU-FE-service-booking-launch-T01
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68dc79db557a0e9a7d8f9
  cardUrl: https://trello.com/c/eosTPdgV/26-du-26-send-a-qualified-request-to-one-provider
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: a3024e46d7d890388e55ef2e7b8257a1432f7fa8f23b0e7d1119037ae063b8bb
  draftContentHash: 5b662a8e27f95b1c9bc43fca7f0edc21e7f10ffddcbaf0325439a163ba7b1ac5
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: e84c8f7f8aee487edd109aa3102ecdc79e3f367c54a79d5176c2fc02a0429221
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T02] Send a qualified Request to one Provider'
    managedContentHash: a3024e46d7d890388e55ef2e7b8257a1432f7fa8f23b0e7d1119037ae063b8bb
  implementationReady: false
  cardName: '[DU-26] Send a qualified Request to one Provider'
  proposedManagedContentHash: a3024e46d7d890388e55ef2e7b8257a1432f7fa8f23b0e7d1119037ae063b8bb
  publishedCardName: '[DU-26] Send a qualified Request to one Provider'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-26
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T02
  sha256: 4ca98316403035ca5ea01f95502253d61da7b987e523d4d4376c3693bc88f020
  body_sha256: 0efcad2c36eddd0a3b7c33bc7ffa71f1771694439d487a298c376d31789a45f9
---

# [DU-26] Send a qualified Request to one Provider

Ticket ID: DU-26
Local reconciliation ID: DU-FE-service-booking-launch-T02
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-02
Acceptance criteria: AC-02
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Deliver a recoverable Request form for category, general location, scope, timing, budget and optional images, enforcing verified contact and the shared account gate. Preserve the selected Provider and request-time Offering basis.

## Acceptance checklist

- [ ] AC-02 (US-02): A Customer can send every qualified Request field and optional images to one selected Provider without public contact exposure.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-25](https://trello.com/c/uwfR3JYz/25-du-25-discover-service-offerings-and-provider-trust).
- External prerequisite: Request creation/snapshot, verified-contact/session and secured media contracts.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- Every required field; optional images; single Provider; invalid input; retained input after recoverable failure; duplicate submission; no public contact leakage.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/eosTPdgV/26-du-26-send-a-qualified-request-to-one-provider
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
