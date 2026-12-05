---
id: DU-FE-service-booking-launch-T07
title: Submit pricing complaints and Provider evidence
external_key: DU-31
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-01
criteria:
- AC-08
blocked_by:
- DU-FE-service-booking-launch-T03
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68df1099d0d533f5af325
  cardUrl: https://trello.com/c/Paok0MSW/31-du-31-submit-pricing-complaints-and-provider-evidence
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: 643b12e10600b6547c617398880d19b6647602e3e12bf68eb42bbb09d8e874ec
  draftContentHash: b4f7fb32b4bab26202458dce66709a8b47900d19a7bc24ac9221323fc8ba7935
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: fff0f91517351c88532efadb23184dc23cdeee50d33ebe07fdd8f6cbf459d160
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T07] Submit pricing complaints and Provider evidence'
    managedContentHash: 643b12e10600b6547c617398880d19b6647602e3e12bf68eb42bbb09d8e874ec
  implementationReady: false
  cardName: '[DU-31] Submit pricing complaints and Provider evidence'
  proposedManagedContentHash: 643b12e10600b6547c617398880d19b6647602e3e12bf68eb42bbb09d8e874ec
  publishedCardName: '[DU-31] Submit pricing complaints and Provider evidence'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-31
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T07
  sha256: 3344c2f13a840b7d5ceb3dc0f7e71b85d2bb31f3c0e5eb1d4b4489b4a6b76194
  body_sha256: 2c7aceeeba2dea459c3571cfc7422b2a22279768ea0709f00fa8c7bdf3f67c73
---

# [DU-31] Submit pricing complaints and Provider evidence

Ticket ID: DU-31
Local reconciliation ID: DU-FE-service-booking-launch-T07
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-01
Acceptance criteria: AC-08
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Present the immutable request-time Offering basis with a pricing complaint, Customer external evidence and Provider scope-change response. Show authorized moderation outcomes without implying service-payment dispute protection.

## Acceptance checklist

- [ ] AC-08 (US-01): Pricing complaints show the original Offering basis and permit evidence from both parties.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-27](https://trello.com/c/Fo4Av7WK/27-du-27-accept-redacted-leads-and-restore-allowance).
- External prerequisite: Pricing snapshot, complaint/response, secured evidence and progressive moderation contracts.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- Original basis persists after Offering edits; both parties submit scoped evidence; visibility enforced; warning/reduced visibility/removal/suspension state where authorized.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/Paok0MSW/31-du-31-submit-pricing-complaints-and-provider-evidence
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
