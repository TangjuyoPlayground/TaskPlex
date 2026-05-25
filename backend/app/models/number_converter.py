"""
Number base conversion models
"""

from typing import Literal

from pydantic import BaseModel, Field


class NumberConversionRequest(BaseModel):
    """Request model for number base conversion"""

    number: str = Field(..., description="Number to convert (as string)", min_length=1)
    from_base: Literal["binary", "decimal", "hexadecimal", "octal"] = Field(
        ..., description="Source number base"
    )
    to_base: Literal["binary", "decimal", "hexadecimal", "octal"] = Field(
        ..., description="Target number base"
    )


class NumberConversionResponse(BaseModel):
    """Response model for number base conversion"""

    success: bool
    message: str
    original_number: str | None = None
    original_base: str | None = None
    converted_number: str | None = None
    converted_base: str | None = None
