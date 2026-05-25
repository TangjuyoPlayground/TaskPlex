"""
Gradient generator models
"""

from enum import StrEnum

from pydantic import BaseModel, Field


class GradientType(StrEnum):
    """Enum for gradient types"""

    LINEAR = "linear"
    RADIAL = "radial"
    CONIC = "conic"


class GradientGeneratorRequest(BaseModel):
    """Request model for gradient generation"""

    colors: list[str] = Field(
        ..., min_length=2, max_length=10, description="List of colors in HEX format"
    )
    type: GradientType = Field(GradientType.LINEAR, description="Gradient type")
    width: int = Field(800, description="Image width", ge=100, le=4000)
    height: int = Field(600, description="Image height", ge=100, le=4000)
    angle: int = Field(0, description="Angle for linear gradient (0-360)", ge=0, le=360)
    stops: list[float] | None = Field(
        None, description="Color stop positions (0.0 to 1.0), must match colors count"
    )


class GradientGeneratorResponse(BaseModel):
    """Response model for gradient generation"""

    success: bool
    message: str
    filename: str | None = None
    download_url: str | None = None
    css_code: str | None = None
    svg_code: str | None = None
    width: int | None = None
    height: int | None = None
