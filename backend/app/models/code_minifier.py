"""
Code minifier models
"""

from pydantic import BaseModel, Field


class CodeMinifierRequest(BaseModel):
    """Request model for code minification"""

    code: str = Field(..., description="Code to minify")
    language: str = Field(
        default="auto",
        description="Programming language (auto, html, css, javascript, json, xml)",
    )


class CodeMinifierResponse(BaseModel):
    """Response model for code minification"""

    success: bool
    message: str
    result: str = None
    original_size: int = None
    result_size: int = None
    compression_ratio: float = None
