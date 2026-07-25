from enum import Enum
from pydantic import BaseModel, Field


class IssueCategory(str, Enum):
    garbage_overflow = "Garbage Overflow"
    illegal_dumping = "Illegal Dumping"
    water_or_sewage = "Water or Sewage Issue"
    air_or_smoke = "Air or Smoke Pollution"
    road_blockage = "Road Blockage or Debris"
    damaged_asset = "Damaged Public Asset"


class Severity(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"


class IncidentStatus(str, Enum):
    draft = "Draft"
    submitted = "Submitted"
    in_progress = "In Progress"
    resolved = "Resolved"


class LocationPayload(BaseModel):
    latitude: float = Field(ge=-90, le=90)
    longitude: float = Field(ge=-180, le=180)
    label: str | None = None


class AiTriage(BaseModel):
    title: str
    category: IssueCategory
    cleaned_description: str
    severity: Severity
    confidence: float = Field(ge=0, le=1)
    assignment_key: str
    location_notes: str | None = None
    prompt_version: str = "incident-triage-v1.0.0"


class AnalyzeRequest(BaseModel):
    image_url: str
    description: str | None = None
    location: LocationPayload


class CreateIncidentRequest(BaseModel):
    image_url: str
    description: str
    location: LocationPayload
    ai: AiTriage
    citizen_confirmed_category: IssueCategory


class IncidentSummary(BaseModel):
    app_report_id: str
    servicenow_sys_id: str
    incident_number: str
    status: IncidentStatus
    title: str
    category: IssueCategory
    public_comment: str | None = None


class DuplicateCheckRequest(BaseModel):
    category: IssueCategory
    location: LocationPayload
    ai_title: str = Field(min_length=1, max_length=160)
    description: str | None = Field(default=None, max_length=2000)


class DuplicateMatch(BaseModel):
    report_id: str
    distance_meters: int
    created_at: str
    reason: str


class DuplicateCheckResponse(BaseModel):
    has_possible_duplicate: bool
    matches: list[DuplicateMatch]
