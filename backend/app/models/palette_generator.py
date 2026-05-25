"""
Palette generator models
"""

from enum import StrEnum

from pydantic import BaseModel, Field


class PaletteScheme(StrEnum):
    """Enum for palette generation schemes"""

    MONOCHROMATIC = "monochromatic"
    COMPLEMENTARY = "complementary"
    TRIADIC = "triadic"
    ANALOGOUS = "analogous"
    SPLIT_COMPLEMENTARY = "split_complementary"
    TETRADIC = "tetradic"


class PaletteGeneratorRequest(BaseModel):
    """Request model for palette generation"""

    base_color: str = Field(..., description="Base color in HEX format (e.g., #FF0000)")
    scheme: PaletteScheme = Field(
        PaletteScheme.COMPLEMENTARY, description="Color scheme to generate"
    )
    count: int = Field(5, description="Number of colors in palette", ge=2, le=10)


class ColorInfo(BaseModel):
    """Color information"""

    hex: str
    rgb: str
    hsl: str
    name: str | None = None


class PaletteGeneratorResponse(BaseModel):
    """Response model for palette generation"""

    success: bool
    message: str
    colors: list[ColorInfo] = []
    scheme: str | None = None
    base_color: str | None = None
