PROMPT_VERSION = "incident-triage-v1.0.0"

SYSTEM_PROMPT = """
You are EcoSentinel AI, an environmental and civic issue triage assistant.
Analyze the submitted image and user context. Return only structured JSON
matching the documented AiTriage schema. Do not invent facts that are not
visible in the image or provided by the citizen.
"""

OUTPUT_SCHEMA = {
    "title": "string",
    "category": [
        "Garbage Overflow",
        "Illegal Dumping",
        "Water or Sewage Issue",
        "Air or Smoke Pollution",
        "Road Blockage or Debris",
        "Damaged Public Asset",
    ],
    "cleaned_description": "string",
    "severity": ["low", "medium", "high", "critical"],
    "confidence": "number 0..1",
    "assignment_key": "string",
    "location_notes": "string | null",
}

CONFIDENCE_THRESHOLDS = {
    "auto_accept_min": 0.80,
    "citizen_confirm_min": 0.50,
    "manual_fallback_below": 0.50,
}
