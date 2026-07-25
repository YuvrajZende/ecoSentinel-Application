from fastapi import Depends, FastAPI
from slowapi import Limiter
from slowapi.util import get_remote_address

from app.config import settings
from app.models import AnalyzeRequest, CreateIncidentRequest, DuplicateCheckRequest
from app.security import current_user
from app.services import ai_service, duplicate_detection_service, servicenow_service

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title=settings.app_name)
app.state.limiter = limiter


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/v1/ai/analyze")
@limiter.limit("20/minute")
async def analyze_incident(payload: AnalyzeRequest, user: dict = Depends(current_user)):
    return await ai_service.analyze(payload)


@app.post("/v1/incidents")
@limiter.limit("10/minute")
async def create_incident(payload: CreateIncidentRequest, user: dict = Depends(current_user)):
    return await servicenow_service.create_incident(payload, user)


@app.post("/v1/reports/duplicates/check")
@limiter.limit("30/minute")
async def check_duplicates(payload: DuplicateCheckRequest, user: dict = Depends(current_user)):
    return await duplicate_detection_service.check(payload, user)


@app.get("/v1/incidents/{sys_id}")
@limiter.limit("60/minute")
async def get_incident(sys_id: str, user: dict = Depends(current_user)):
    return await servicenow_service.get_incident(sys_id, user)
