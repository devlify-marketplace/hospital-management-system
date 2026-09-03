import logging

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from app.routers import receptionist

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="AI Receptionist Service", version="0.1.0")

app.include_router(receptionist.router, prefix="/receptionist", tags=["receptionist"])


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    # Safety net: an unexpected error here previously bubbled up as a bare
    # 500 with no body, which the gateway forwarded as-is and the web app
    # rendered as "Request failed (500)". Always return a JSON body so the
    # frontend has a real message to show instead of a blank error.
    logging.getLogger(__name__).exception("Unhandled error in ai-service")
    return JSONResponse(status_code=500, content={"message": "Internal server error"})


@app.get("/health")
def health():
    return {"status": "ok"}
