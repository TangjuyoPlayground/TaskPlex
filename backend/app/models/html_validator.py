"""
Models for HTML validation.
"""

from pydantic import BaseModel, Field


class HTMLError(BaseModel):
    """Represents a validation issue found in HTML content."""

    message: str
    line: int | None = None
    column: int | None = None
    context: str | None = None


class HTMLValidationRequest(BaseModel):
    """Request payload for HTML validation."""

    html: str = Field(..., min_length=1, description="HTML content to validate")


class HTMLValidationResponse(BaseModel):
    """Response payload for HTML validation."""

    success: bool
    message: str
    valid: bool
    errors: list[HTMLError]
    warnings: list[str] | None = None
