# EcoSentinel AI FastAPI Contract

All non-health endpoints require `Authorization: Bearer <app_jwt>` unless noted. All responses include `x-correlation-id`.

## POST /v1/auth/social

Exchanges a Google or Apple identity token for an EcoSentinel JWT.

Request:
```json
{ "provider": "google|apple", "identity_token": "string", "device_id": "string" }
```

Validation: provider must be supported; token must verify with provider; device_id max 128 chars.

Responses:
- `200 OK`: `{ "access_token": "string", "refresh_token": "string", "expires_in": 900, "user": { "id": "uuid", "email": "string", "display_name": "string" } }`
- `401`: invalid identity token.
- `429`: too many attempts.

## POST /v1/auth/refresh

Request: `{ "refresh_token": "string" }`

Responses:
- `200 OK`: new access/refresh token pair.
- `401`: expired, revoked, or invalid refresh token.

## POST /v1/evidence/uploads

Creates a signed Supabase upload target for private image evidence.

Request:
```json
{ "file_name": "string", "content_type": "image/jpeg|image/png|image/heic", "size_bytes": 1 }
```

Validation: image content type only; max configured size; authenticated user.

Responses:
- `201 Created`: `{ "upload_id": "uuid", "upload_url": "string", "storage_path": "string", "expires_at": "iso-date" }`
- `400`: invalid file metadata.
- `413`: image too large.

## POST /v1/ai/analyze

Runs versioned GPT-4.1 Vision triage.

Request:
```json
{
  "image_url": "signed-url",
  "description": "string|null",
  "location": { "latitude": 0, "longitude": 0, "label": "string|null" }
}
```

Validation: valid signed evidence URL; latitude -90..90; longitude -180..180.

Responses:
- `200 OK`: `AiTriage` with `title`, `category`, `cleaned_description`, `severity`, `confidence`, `assignment_key`, `location_notes`, `prompt_version`.
- `422`: invalid payload.
- `424`: OpenAI unavailable or invalid AI output.
- `429`: rate limited.

## POST /v1/reports/duplicates/check

Checks likely duplicates before ServiceNow creation.

Request:
```json
{
  "category": "Garbage Overflow",
  "location": { "latitude": 0, "longitude": 0, "label": "string|null" },
  "ai_title": "string",
  "description": "string|null"
}
```

Responses:
- `200 OK`: `{ "has_possible_duplicate": true, "matches": [{ "report_id": "uuid", "distance_meters": 80, "created_at": "iso-date", "reason": "same category within threshold" }] }`

## POST /v1/incidents

Creates the ServiceNow Incident after citizen confirmation.

Request: `CreateIncidentRequest` with `image_url`, `description`, `location`, `ai`, and `citizen_confirmed_category`.

Responses:
- `201 Created`: `IncidentSummary` with app report id, ServiceNow sys_id, incident number, status, title, category, public comment.
- `400`: missing required confirmed fields.
- `409`: idempotency key already used; existing incident returned.
- `424`: ServiceNow unavailable or rejected creation.
- `429`: rate limited.

## GET /v1/incidents/{sys_id}

Fetches live incident detail from ServiceNow.

Responses:
- `200 OK`: `IncidentSummary`.
- `403`: incident does not belong to authenticated citizen.
- `404`: mapping or ServiceNow record not found.
- `424`: ServiceNow unavailable.

## Error Schema

```json
{ "error": { "code": "string", "message": "string", "correlation_id": "uuid", "details": {} } }
```
