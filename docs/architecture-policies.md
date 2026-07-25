# EcoSentinel AI Architecture Policies

## Duplicate Detection

Backend duplicate checks use deterministic rules before ServiceNow creation:
- Same citizen, same category, within 250 meters, created within 24 hours.
- Similar AI title/description using normalized token overlap >= 0.65.
- Configurable thresholds by category for radius and time window.
- Return warning matches to mobile; citizen may continue if the report is legitimate.
- Never auto-merge in V1.

## AI Prompt Management

- Prompts live in `backend/app/prompts/` with immutable version identifiers.
- AI responses must match the documented `AiTriage` schema.
- Confidence >= 0.80 may be presented as strong recommendation.
- Confidence 0.50-0.79 requires citizen confirmation.
- Confidence < 0.50 or AI failure falls back to manual category selection.
- Prompt version is stored with report metadata and AI cache.

## ServiceNow Synchronization

- Report detail fetches live ServiceNow data whenever possible.
- Report lists may use cached metadata for up to 60 seconds with background refresh.
- ServiceNow read retry: 2 attempts with exponential backoff.
- ServiceNow create uses an idempotency key to avoid duplicate incidents after retry.
- Conflict rule: ServiceNow status always wins over cached app metadata.

## Authentication Lifecycle

- Citizen signs in with Google or Apple.
- FastAPI verifies provider identity token, upserts `User`, and issues JWT access token.
- Access token TTL: 15 minutes.
- Refresh token TTL: 30 days, rotating on every refresh.
- Mobile stores tokens in secure storage.
- Logout deletes local tokens and revokes refresh token server-side.
- Account recovery is delegated to Google/Apple.

## Deployment

Environments:
- Development: local Expo and local FastAPI.
- Staging: hosted FastAPI, staging Supabase, ServiceNow sub-prod/sandbox.
- Production: hosted HTTPS FastAPI, production Supabase, production ServiceNow credentials.

Configuration:
- All secrets via environment variables or platform secret manager.
- No secrets committed to repo.
- Required HTTPS for mobile-backend and backend-provider traffic.
- CI/CD should run TypeScript check, Python syntax/tests, and deployment smoke checks.
- Rollback uses previous backend deployment and previous mobile build/channel.

## Monitoring

Collect structured logs with correlation IDs for:
- API request latency and status.
- OpenAI processing time and confidence distribution.
- Supabase upload duration/failures.
- ServiceNow response time and incident creation success rate.
- Authentication failures.
- Duplicate warning frequency.
- Overall application error rate.
