"""
Image processing models
"""

from typing import Literal

from pydantic import BaseModel, Field


class ImageCompressionRequest(BaseModel):
    """Request model for image compression"""

    quality: Literal["low", "medium", "high"] = Field(
        default="medium", description="Compression quality preset"
    )


class ImageConversionRequest(BaseModel):
    """Request model for image format conversion"""

    output_format: str = Field(..., description="Target image format (e.g., jpg, png, webp)")
    quality: Literal["low", "medium", "high"] = Field(
        default="medium", description="Conversion quality"
    )


class ImageProcessingResponse(BaseModel):
    """Response model for image processing"""

    success: bool
    message: str
    filename: str
    download_url: str | None = None
    original_size: int | None = None
    processed_size: int | None = None
    compression_ratio: float | None = None
    dimensions: dict | None = None


class ColorInfo(BaseModel):
    """Color information with hex value and ratio in the image"""

    hex: str = Field(..., description="Hexadecimal color value")
    ratio: float = Field(..., description="Proportion of this color in the image (0-1)")


class ColorExtractionResponse(BaseModel):
    """Response model for color extraction"""

    success: bool
    message: str
    filename: str
    colors: list[ColorInfo]


class CollageRequest(BaseModel):
    """Request model for creating a collage"""

    rows: int = Field(..., ge=1, le=10, description="Number of rows in the grid")
    cols: int = Field(..., ge=1, le=10, description="Number of columns in the grid")
    image_order: list[int] = Field(
        ..., description="Order of images in the grid (indices from 0 to rows*cols-1)"
    )
