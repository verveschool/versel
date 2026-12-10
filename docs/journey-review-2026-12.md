# December 2026 journey review (draft)

## Audit and plan

Reviewed the actual production source at 402ad98 in verveschool/versel, not the historical v0-verveschool repository. The Next.js App Router site already had public routes, WhatsApp application draft, approved five-stage hiring architecture, commercial headline figures, logo disclosure, 17 essays, 19 book chapters, People and legal pages. The Workspace introduction was out of date: the production Susanoo deployment now matches authenticated code at 046264e, not the earlier synthetic demo. Its historical screenshot remains explicitly synthetic.

The implementation order was: preserve working URLs, integrations, editorial content and confirmed claims; clarify both audience journeys; correct Workspace access copy; then extend the operational workflows in Susanoo.

## Changes

- app/page.tsx: two distinct candidate and hiring-partner entry points.
- components/hiring-process.tsx: four-step home summary groups sourcing and assessment; detailed partner process retains the approved five-stage sequence and original activities.
- app/candidates/page.tsx: separate application draft, role-aligned assessment and employer decision, privacy sharing context, contact and correction path; no new fee, timing, interview or job guarantee.
- app/partners/page.tsx: separate structured WhatsApp brief (review before sending), intake, shortlist and employer decision context; existing logo assets with a qualified past-work label.
- components/commercial-terms.tsx: owner-approved removal of fixed percentage, payment period and replacement-duration headlines. Describes placement fee basis, earning/payment timing and replacement coverage, with a separate request for written, organisation-specific commercial terms and existing Terms of Use.
- app/workspace/page.tsx: provisioned sign-in and released partner view; financial posting still unavailable. Historical preview explicitly synthetic.
- app/design-tokens.css, app/globals.css: existing charcoal/violet visual system, synchronized semantic status colors, responsive journeys.

People records/photos, essays, book arguments and chapters, legal policy text, redirects, SEO, analytics and external destinations remain unchanged. No applications or messages were sent.

## Approval gates

Previous design-qa.md and docs/website-upgrade.md record prior owner approval of the five-stage partner process, 24 existing reference logos and headline commercial terms. A partner-specific agreement sample has been supplied for design review. The owner subsequently confirmed removing all fixed headline terms publicly and asking partners to request their own written terms. This supersedes the earlier approval of numeric headline claims. Additional logo approvals and the revised workflow taxonomy are pending. No partner-specific figures, documents or terms from the sample have been placed in public source. This is a review branch: the new public pricing approach is confirmed, but do not publish new detailed terms or logos until their approval and release review.

1. Confirm fee basis, entitlement trigger, Net 30 starting event, replacement period/eligibility/exclusions/remedy and agreement variations. A partner-specific sample does not establish universal terms.
2. Confirm new assets/names, relationship category (past/current client, collaborator, portfolio or other) and permission for public display. Review the existing 24 references too; partner-logo-review.csv is an inventory, not new approval.
3. Confirm the specific candidate material approved for introductions and how sharing is authorized. Existing Privacy Policy wording remains; no new consent/timeline policy is invented.
4. Case studies/testimonials omitted pending approved sources.

## Validation

Run npm run lint, npm run build and git diff --check. Browser walkthrough checks canonical routes and responsive/keyboard/interaction behavior without sending a message. The separate delivery handover records exact checks and screenshots.
