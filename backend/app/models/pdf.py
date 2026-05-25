from pydantic import BaseModel


class PDFProcessingResponse(BaseModel):
    success: bool
    message: str
    filename: str | None = None
    download_url: str | None = None
    download_urls: list[str] | None = None
    total_pages: int | None = None
    original_size: int | None = None
    processed_size: int | None = None
    filenames: list[str] | None = None


class PDFSplitRequest(BaseModel):
    pages: str | None = None
    page_ranges: str | None = None


class PDFReorganizeRequest(BaseModel):
    page_order: str


class PDFInfoResponse(BaseModel):
    filename: str
    page_count: int
    file_size: int
    encrypted: bool
    metadata: dict | None = None
