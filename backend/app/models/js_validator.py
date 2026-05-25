"""
JavaScript validator models
"""

from pydantic import BaseModel, Field


class JSError(BaseModel):
    """JavaScript validation error"""

    message: str
    line: int | None = None
    column: int | None = None


class JSValidationRequest(BaseModel):
    """Request model for JavaScript validation"""

    javascript: str = Field(..., min_length=1, description="JavaScript code to validate")


class JSValidationResponse(BaseModel):
    """Response model for JavaScript validation"""

    success: bool
    message: str
    valid: bool
    errors: list[JSError] = []
