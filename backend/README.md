# EcoSentinel AI Backend

FastAPI orchestration layer for the citizen mobile app.

## Responsibilities

- Validate app JWTs.
- Run image triage through OpenAI GPT-4.1 Vision.
- Store evidence in Supabase Storage.
- Create and read ServiceNow Incident records.
- Store only app metadata outside ServiceNow.

## Local run

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The current service classes are integration boundaries with deterministic mock behavior. Replace them with real OpenAI, Supabase, and ServiceNow clients once credentials and ServiceNow field mappings are available.
