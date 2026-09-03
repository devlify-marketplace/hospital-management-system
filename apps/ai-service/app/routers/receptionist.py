import logging

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.deps import get_request_context, RequestContext
from app.llm_client import get_receptionist_reply, ReceptionistUnavailable
from app.internal_client import book_appointment_via_ehr, notify_escalation

logger = logging.getLogger(__name__)

# Friendly, patient-facing copy per failure reason. Always answers with
# action="continue_conversation" (HTTP 200) — a broken LLM provider should
# never surface as a raw error in the chat widget.
UNAVAILABLE_MESSAGES = {
    "rate_limited": (
        "We're getting more requests than usual right now — one moment and "
        "try sending that again. If it keeps happening, our front desk can "
        "help you directly."
    ),
    "invalid_api_key": (
        "Our booking assistant is temporarily offline for maintenance. "
        "Please contact the front desk to book your visit."
    ),
    "network_error": (
        "We're having trouble reaching our assistant right now — please try "
        "again in a moment, or contact the front desk."
    ),
}
DEFAULT_UNAVAILABLE_MESSAGE = (
    "Sorry, something went wrong on our end. Please try again, or contact "
    "the front desk to book your visit."
)

router = APIRouter()


class IntakeMessage(BaseModel):
    patient_message: str
    session_id: str
    # Client resends prior turns each call (this service is stateless).
    history: list[dict] = []


class BookingRequest(BaseModel):
    department: str
    scheduled_at: str  # ISO 8601


# Symptom keywords that always escalate to a human instead of letting the
# AI continue the conversation. Keep this conservative — false positives
# (unnecessary escalation) are far cheaper than false negatives here.
URGENT_KEYWORDS = [
    "chest pain", "can't breathe", "severe bleeding", "unconscious",
    "suicidal", "stroke", "seizure",
]


@router.post("/chat")
async def chat(msg: IntakeMessage, ctx: RequestContext = Depends(get_request_context)):
    lowered = msg.patient_message.lower()

    if any(keyword in lowered for keyword in URGENT_KEYWORDS):
        await notify_escalation(session_id=msg.session_id, reason="urgent_symptom_detected")
        return {
            "action": "escalate_to_human",
            "reason": "urgent_symptom_detected",
            "message": (
                "This sounds urgent — connecting you with a nurse right away. "
                "If this is an emergency, please call emergency services immediately."
            ),
        }

    # Non-urgent path: Claude handles intake/FAQ conversation under a system
    # prompt that forbids diagnosis (see claude_client.py). It only ever
    # gathers information here — actual booking happens via POST /book,
    # a separate deterministic call, so the model can never silently create
    # a record on the hospital's behalf.
    try:
        reply = await get_receptionist_reply(msg.patient_message, msg.history)
    except ReceptionistUnavailable as exc:
        logger.warning(
            "receptionist LLM unavailable: reason=%s upstream_status=%s session=%s",
            exc.reason, exc.upstream_status, msg.session_id,
        )
        return {
            "action": "continue_conversation",
            "hospital_id": ctx.hospital_id,
            "message": UNAVAILABLE_MESSAGES.get(exc.reason, DEFAULT_UNAVAILABLE_MESSAGE),
        }

    return {
        "action": "continue_conversation",
        "hospital_id": ctx.hospital_id,
        "message": reply,
    }


@router.post("/book")
async def book(req: BookingRequest, ctx: RequestContext = Depends(get_request_context)):
    # Deterministic, non-AI booking call — the receptionist chat gathers the
    # department/time conversationally, but this endpoint is what actually
    # creates the appointment, so there's always a concrete audit trail of
    # who/what triggered the write.
    result = await book_appointment_via_ehr(
        user_id=ctx.user_id,
        hospital_id=ctx.hospital_id,
        roles=ctx.roles,
        department=req.department,
        scheduled_at=req.scheduled_at,
    )
    return {"action": "booked", "appointment": result}
