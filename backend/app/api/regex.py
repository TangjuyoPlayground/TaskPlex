"""
Regex validation API endpoints
"""

import asyncio

from fastapi import APIRouter, HTTPException

from app.models.regex import RegexValidationRequest, RegexValidationResponse
from app.services.regex_service import validate_regex

router = APIRouter(prefix="/regex", tags=["Regex"])

# Maximum wall-clock time we'll let a single regex evaluation use. Python's
# `re` engine can't be interrupted, so the worker thread keeps running — but
# the event loop is freed and the caller gets a 400 quickly.
_REGEX_TIMEOUT_SECONDS = 2.0


@router.post("/validate", response_model=RegexValidationResponse)
async def validate_regex_pattern(request: RegexValidationRequest):
    """
    Validate a regex pattern against test strings

    - **pattern**: Regular expression pattern to test
    - **test_strings**: List of strings to test against the pattern
    - **flags**: Optional regex flags (i=ignorecase, m=multiline, s=dotall, x=verbose)
    """
    try:
        result = await asyncio.wait_for(
            asyncio.to_thread(
                validate_regex,
                request.pattern,
                request.test_strings,
                request.flags,
            ),
            timeout=_REGEX_TIMEOUT_SECONDS,
        )
    except TimeoutError:
        raise HTTPException(
            status_code=400,
            detail="Regex evaluation timed out — pattern is too expensive to evaluate.",
        ) from None

    if not result.success:
        raise HTTPException(status_code=400, detail=result.message)

    return result
