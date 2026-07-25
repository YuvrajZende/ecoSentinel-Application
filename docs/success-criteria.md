# EcoSentinel AI V1 Success Criteria

V1 is accepted only when the product proves a complete citizen-to-ServiceNow workflow, not just isolated screens.

## Measurable Goals

- First-time user can launch the app, authenticate, submit image/location/description, review AI triage, create a ServiceNow incident, and view tracking in under 60 seconds on normal network.
- AI analysis p95 latency target: 8 seconds or less.
- ServiceNow incident creation success target: at least 95% during normal operation, excluding third-party outages.
- Image upload p95 latency target: 10 seconds or less for a compressed mobile image under normal network.
- Duplicate detection warns on likely accidental duplicates without blocking legitimate submissions.
- Hackathon demo must run end-to-end without manual database edits, manual ServiceNow record creation, or backend console intervention.

## Definition Of Done

- Social auth works with Google or Apple identity and backend JWT session management.
- Report submission includes image evidence, GPS/map location, optional description, AI triage, and citizen category confirmation.
- Backend creates a ServiceNow Incident and returns incident number plus tracking reference.
- My Reports displays submitted incidents and live/detail ServiceNow status.
- Draft recovery handles offline, upload failure, and ServiceNow failure after upload.
- Loading, empty, error, retry, and low-confidence AI states are visible and understandable.
- Accessibility basics are met: readable contrast, scalable text, labeled controls, and usable touch targets.
- API documentation, data model, deployment notes, prompt versioning, and observability requirements are present in the repo.
