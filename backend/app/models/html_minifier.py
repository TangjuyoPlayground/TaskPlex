"""
HTML minifier models
"""

from pydantic import BaseModel, Field


class HTMLMinifierRequest(BaseModel):
    """Request model for HTML minification"""

    html: str = Field(..., description="HTML code to minify")


class HTMLMinifierResponse(BaseModel):
    """Response model for HTML minification"""

    success: bool
    message: str
    result: str = None
    original_size: int = None
    result_size: int = None
    compression_ratio: float = None
