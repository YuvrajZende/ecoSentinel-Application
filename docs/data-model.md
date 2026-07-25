# EcoSentinel AI Logical Data Model

ServiceNow owns incident business state. Supabase owns only app metadata, identity mapping, evidence references, and audit records.

## Supabase-Owned Entities

User:
- `id uuid` primary key.
- `provider google|apple`, `provider_subject string`, unique together.
- `email string?`, `display_name string?`.
- `created_at`, `last_login_at`.
- Does not duplicate ServiceNow caller records.

Report Metadata:
- `id uuid`, `user_id uuid`.
- `servicenow_sys_id string?`, `incident_number string?`.
- `storage_path string`, `category string`, `ai_prompt_version string`.
- `created_at`, `submitted_at`.
- Lifecycle: created after upload, linked after ServiceNow create, never owns status.

Draft Report:
- Local mobile first; optional Supabase backup later.
- Fields: local id, image local uri/storage path, location, description, AI result, retry state.
- Lifecycle: created on partial/offline flow, deleted after ServiceNow create succeeds.

AI Analysis Cache:
- `id uuid`, `user_id`, `image_hash`, `prompt_version`, `ai_response jsonb`, `confidence numeric`, `created_at`.
- Used for reproducibility and retry; not used as business truth.

Device Notification Token:
- Deferred for V1 notifications, but model reserved.
- `id uuid`, `user_id`, `platform ios|android`, `expo_push_token`, `enabled`, timestamps.

ServiceNow Reference Mapping:
- `id uuid`, `report_metadata_id`, `servicenow_sys_id`, `incident_number`, `created_by_integration_user`, timestamps.
- Enforces citizen ownership for mobile reads.

Audit Log:
- `id uuid`, `correlation_id`, `user_id?`, `event_type`, `external_system`, `status`, `latency_ms`, `metadata jsonb`, `created_at`.
- Records auth, upload, AI, duplicate check, ServiceNow create/read, and failures.

## ServiceNow-Only Data

- Incident state, impact, urgency, priority, assignment group, assignee, work notes, internal comments, resolution code, close notes, SLA data.
- Mobile can display only approved public comment/resolution status through backend filtering.
