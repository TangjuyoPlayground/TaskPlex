"""
QR Code generation models
"""

from pydantic import BaseModel, Field


class QRCodeRequest(BaseModel):
    """Request model for QR code generation"""

    data: str = Field(
        ...,
        description="Data to encode in QR code (text, URL, etc.)",
        min_length=1,
        max_length=2953,
    )
    size: int | None = Field(
        10, description="Size of each box in pixels (default: 10)", ge=1, le=50
    )
    border: int | None = Field(4, description="Border size in boxes (default: 4)", ge=0, le=10)
    error_correction: str | None = Field(
        "M", description="Error correction level (L, M, Q, H)", pattern="^[LMQH]$"
    )


class QRCodeResponse(BaseModel):
    """Response model for QR code generation"""

    success: bool
    message: str
    qr_code_url: str | None = None
    filename: str | None = None


class QRCodeReadRequest(BaseModel):
    """Request model for QR code reading (file upload handled separately)"""

    pass  # File is uploaded via Form, not JSON


class QRCodeReadResponse(BaseModel):
    """Response model for QR code reading"""

    success: bool
    message: str
    data: str | None = None  # Decoded QR code data
    qr_type: str | None = None  # Type of QR code (QRCODE, etc.)
