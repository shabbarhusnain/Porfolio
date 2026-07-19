import os
import logging
import httpx
from fastapi import HTTPException

logger = logging.getLogger(__name__)

# Emergent managed email proxy - CONSTANT
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY", "")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "Portfolio")

async def send_email(recipient_email: str, subject: str, html_content: str, reply_to: str = None):
    """Send email via Emergent's managed Resend integration"""
    payload = {
        "to": [recipient_email],
        "subject": subject,
        "html": html_content,
        "from_name": EMAIL_FROM_NAME,
    }
    if reply_to:
        payload["contact_email"] = reply_to

    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return {
            "status": "success",
            "message": f"Email sent to {recipient_email}",
            "email_id": resp.json().get("id"),
        }
    except httpx.HTTPStatusError as e:
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        raise HTTPException(status_code=502, detail="Failed to send email")
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send email")
