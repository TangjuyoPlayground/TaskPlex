"""
Regex validation models
"""

from pydantic import BaseModel, Field


class RegexValidationRequest(BaseModel):
    """Request model for regex validation"""

    pattern: str = Field(..., description="Regular expression pattern to test")
    test_strings: list[str] = Field(..., description="List of strings to test against the pattern")
    flags: str | None = Field(
        default=None,
        description="Regex flags (i=ignorecase, m=multiline, s=dotall, x=verbose)",
    )


class RegexMatch(BaseModel):
    """Model for a single regex match result"""

    string: str
    matched: bool
    matches: list[str] | None = None
    groups: list[str] | None = None


class RegexValidationResponse(BaseModel):
    """Response model for regex validation"""

    success: bool
    message: str
    pattern: str
    results: list[RegexMatch]
    valid_pattern: bool
