---
id: DU-FE-service-booking-launch-T06
title: Distinguish sponsored placement from organic results
external_key: DU-30
feature: DU-FE-service-booking-launch
feature_revision: 3
epic: DU-EP-hcmc-marketplace-services-launch
stories:
- US-04
criteria:
- AC-07
blocked_by:
- DU-FE-service-booking-launch-T01
state: ready
tracker:
  previous_state: published
  boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
  listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
  cardId: ari:cloud:trello::card/workspace/6a9eaa645b24ef116876592e/6aa68dea562e835d20552dd9
  cardUrl: https://trello.com/c/OhK765ZT/30-du-30-distinguish-sponsored-placement-from-organic-results
  lastSyncedAt: '2026-09-13T13:01:34.389Z'
  lastManagedContentHash: d3175a841eb4d4ce524b5e120ba9767d4ce519e4bd4ce10ab1f2303659f6396f
  draftContentHash: ae8e42ba02bbf9dc9c0c2b29a069a3f3bb3391128245f76e5438f0c9a9c65d13
  sourceHash: e7cb271ee40d7b187ae3c91239405539a9dd3cc745201ee715adc00f4335fdeb
  sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
  breakdownApproval:
    evidence: 'User message: Approved all — approves the version-1 breakdown of all 16 tickets and Agile
      Sprint Board / Backlog destination; source URLs remain missing.'
    approvedDraftContentHash: 17bb252c205f401c45e4127e9bdefd7b3df979eed4fbdb9659a03cf3f886a0c7
    specRevision: 3
  publicationApproval:
    evidence: User requested continuation after adding decoup-specs to GitHub and instructed each ticket
      title to include its ticket ID.
    boardId: ari:cloud:trello::board/workspace/6a9eaa645b24ef116876592e/6aa038f34500933e295dd630
    listId: ari:cloud:trello::list/workspace/6a9eaa645b24ef116876592e/6aa038fe4500933e295de607
    specRevision: 3
    sourceUrl: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md
    cardName: '[DU-FE-service-booking-launch-T06] Distinguish sponsored placement from organic results'
    managedContentHash: d3175a841eb4d4ce524b5e120ba9767d4ce519e4bd4ce10ab1f2303659f6396f
  implementationReady: false
  cardName: '[DU-30] Distinguish sponsored placement from organic results'
  proposedManagedContentHash: d3175a841eb4d4ce524b5e120ba9767d4ce519e4bd4ce10ab1f2303659f6396f
  publishedCardName: '[DU-30] Distinguish sponsored placement from organic results'
  ticketIdAssignment:
    evidence: User defined the Trello card number as the ticket ID in DU-<number> format.
    externalKey: DU-30
    assignedAt: '2026-09-13T13:01:34.389Z'
status: CONFIRMED
adopted_from:
  path: ../../DecoUp/decoup-web/.scratch/trello/DU-FE-service-booking-launch-T06
  sha256: a3dd1775f69498ae437aa658e96abde3854bdf03a936371204e7218698e7dd04
  body_sha256: e30affed091d4c7282161d422403ac5402c8d13bdab48b005b65c84c9cf07146
---

# [DU-30] Distinguish sponsored placement from organic results

Ticket ID: DU-30
Local reconciliation ID: DU-FE-service-booking-launch-T06
Owner: decoup-web / frontend / web-app
Epic: DU-EP-hcmc-marketplace-services-launch @ revision 3
Feature: DU-FE-service-booking-launch @ approved revision 3
Stories: US-04
Acceptance criteria: AC-07
Canonical source: ../decoup-specs/specs/frontend/DU-FE-service-booking-launch.md (relative to decoup-web)
Shareable source URL: https://github.com/Kouvuli/decoup-specs/blob/537a6a2f3d192e85d85f68366964ad7512ed7d2b/specs/frontend/DU-FE-service-booking-launch.md

## Outcome

Keep clearly labelled eligible sponsored placement distinct from organic discovery and plan claims. Explain plan value without guaranteeing customers or silently boosting organic rank.

## Acceptance checklist

- [ ] AC-07 (US-04): Organic rank remains visually separate from clearly labelled sponsored placement and no tier guarantees customers.

## Implementation boundaries and prerequisites

- Ticket dependencies: [DU-25](https://trello.com/c/uwfR3JYz/25-du-25-discover-service-offerings-and-provider-trust).
- External prerequisite: Separate organic and sponsored discovery projections, sponsorship eligibility and approved plan entitlement copy.
- Companion source: ../decoup-specs/specs/backend/DU-BE-service-booking-lifecycle.md @ approved revision 2. Backend execution ticket ID/link is not yet verified; obtain it before integration readiness. Do not implement backend work here.
- Shared source: ../decoup-specs/specs/shared/DU-SH-service-booking-contract.md @ approved revision 2; ../decoup-specs/specs/shared/DU-SH-account-capabilities.md @ approved revision 2.
- Concrete API shapes, session behavior and contract fixtures must be agreed with their owner; these specifications do not define endpoints. Use scoped fixtures for isolated UI verification; do not claim live integration complete from mocks.
- Public browsing remains anonymous. Transactional actions consume the shared 18+ phone-OTP identity policy and authoritative capability/suspension state. Reuse one identity integration; full independent onboarding/recovery is not silently added by this ticket.
- Compose domains in apps/web/src/app through module index.ts only. Keep business authority, persistence, payment processing and shipping orchestration in backend ownership. Reuse packages only through public exports.
- Handle applicable loading/empty states and pending, success, validation, stale/conflict, unauthorized and recoverable mutation failures; retry without duplicating successful effects.
- No marketing or native-mobile implementation. Check current architecture and migration guidance before implementation; record impact at closeout.

Scaffold note: the existing empty booking module and README describe obsolete managed Bookings. Resolve FE module naming during the first service slice under the repository architecture rules; the backend rename requirement is not authority to rename frontend code in this drafting task. Provider targeting/analytics tool requirements beyond presentation remain a scoped follow-up, not invented dashboards.

## Expected acceptance evidence

- Visible sponsorship label including assistive technology; organic order uses supplied organic projection; Free/Pro changes do not imply hidden boost; no customer guarantees.
- Focused contract and interaction checks against agreed fixtures, plus integration evidence against the owner contract before completion.
- Keyboard flow, accessible labels/errors/focus/status announcements, non-color-only indicators and media accessibility; responsive web evidence.
- npm run check passes; domain imports remain acyclic and no cross-domain internals are imported.

## Review and publication state

Unpublished approved ticket draft. Breakdown approved by user: "Approved all". Implementation remains subject to the listed contract prerequisites.
User-selected board: 🚀 Agile Sprint Board — https://trello.com/b/000BE6ak/%F0%9F%9A%80-agile-sprint-board
Approved list: 📥 Backlog (verified on the selected board).
Published and read-back verified: https://trello.com/c/OhK765ZT/30-du-30-distinguish-sponsored-placement-from-organic-results
Production/beta gates remain those in the canonical Feature; this ticket does not approve regional policy, providers, prices or allowances.
