from app.models import (
    AiTriage,
    AnalyzeRequest,
    CreateIncidentRequest,
    DuplicateCheckRequest,
    DuplicateCheckResponse,
    DuplicateMatch,
    IncidentStatus,
    IncidentSummary,
    IssueCategory,
    Severity,
)
from app.prompts.incident_triage_v1 import PROMPT_VERSION


class AiService:
    async def analyze(self, payload: AnalyzeRequest) -> AiTriage:
        text = f"{payload.description or ''} {payload.image_url}".lower()
        category = IssueCategory.garbage_overflow
        if "sewage" in text or "water" in text or "drain" in text:
            category = IssueCategory.water_or_sewage
        elif "smoke" in text or "air" in text:
            category = IssueCategory.air_or_smoke
        elif "dump" in text or "debris" in text:
            category = IssueCategory.illegal_dumping

        severity = Severity.high if category == IssueCategory.water_or_sewage else Severity.medium
        confidence = 0.86 if payload.description else 0.58

        return AiTriage(
            title=f"{category.value} reported",
            category=category,
            cleaned_description=payload.description or f"Citizen submitted evidence for {category.value}.",
            severity=severity,
            confidence=confidence,
            assignment_key=category.name,
            location_notes=payload.location.label,
            prompt_version=PROMPT_VERSION,
        )


class ServiceNowService:
    async def create_incident(self, payload: CreateIncidentRequest, citizen: dict) -> IncidentSummary:
        # Replace this boundary with the standard ServiceNow Incident REST API call.
        subject = citizen.get("sub", "anonymous")
        synthetic_suffix = abs(hash((subject, payload.image_url))) % 10_000_000

        return IncidentSummary(
            app_report_id=f"app-{synthetic_suffix}",
            servicenow_sys_id=f"mock-sys-{synthetic_suffix}",
            incident_number=f"INC{synthetic_suffix:07d}",
            status=IncidentStatus.submitted,
            title=payload.ai.title,
            category=payload.citizen_confirmed_category,
            public_comment="Received by ServiceNow. Awaiting municipal triage.",
        )

    async def get_incident(self, sys_id: str, citizen: dict) -> IncidentSummary:
        return IncidentSummary(
            app_report_id=f"app-{sys_id}",
            servicenow_sys_id=sys_id,
            incident_number="INC0000000",
            status=IncidentStatus.in_progress,
            title="Incident status fetched from ServiceNow",
            category=IssueCategory.garbage_overflow,
            public_comment="Assigned to municipal response team.",
        )


ai_service = AiService()
servicenow_service = ServiceNowService()


class DuplicateDetectionService:
    async def check(self, payload: DuplicateCheckRequest, citizen: dict) -> DuplicateCheckResponse:
        text = f"{payload.ai_title} {payload.description or ''}".lower()
        looks_repeated = "again" in text or "same" in text or "duplicate" in text
        if not looks_repeated:
            return DuplicateCheckResponse(has_possible_duplicate=False, matches=[])

        return DuplicateCheckResponse(
            has_possible_duplicate=True,
            matches=[
                DuplicateMatch(
                    report_id="recent-local-match",
                    distance_meters=120,
                    created_at="2026-07-25T00:00:00Z",
                    reason="Same category within configured proximity and time window",
                )
            ],
        )


duplicate_detection_service = DuplicateDetectionService()
