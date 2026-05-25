"""
AnyTools API - Main application file
FastAPI application with multi-purpose file processing endpoints
"""

import asyncio
from contextlib import asynccontextmanager
import logging

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
import uvicorn

from app.api import (
    accent_remover,
    audio,
    barcode,
    case_converter,
    code_formatter,
    code_minifier,
    color,
    css_formatter,
    css_minifier,
    csv_converter,
    gradient_generator,
    hash,
    html_formatter,
    html_minifier,
    html_validator,
    image,
    js_formatter,
    js_minifier,
    js_validator,
    json_data_generator,
    json_formatter,
    json_minifier,
    json_validator,
    lorem_ipsum,
    number_converter,
    palette_generator,
    password,
    pdf,
    py_validator,
    qrcode,
    regex,
    security,
    slug,
    text,
    text_extractor,
    units,
    url_encoder,
    uuid_generator,
    video,
    word_counter,
    xml_formatter,
    xml_minifier,
    xml_validator,
)
from app.api import base64 as base64_api
from app.config import (
    API_DESCRIPTION,
    API_TITLE,
    API_VERSION,
    CORS_ALLOW_CREDENTIALS,
    CORS_ORIGINS,
    DEBUG,
    HOST,
    MAX_FILE_SIZE,
    PORT,
    TEMP_DIR,
)
from app.tasks import task_store, tasks_router
from app.utils.file_handler import cleanup_temp_files

logger = logging.getLogger(__name__)


# Background task for periodic cleanup
async def periodic_cleanup():
    """
    Background task that runs every 5 minutes to clean up old temporary files
    and stale in-memory task records.
    """
    while True:
        await asyncio.sleep(300)  # Wait 5 minutes
        try:
            cleanup_temp_files()
            removed = task_store.cleanup_old_tasks()
            logger.info("Periodic cleanup: temp files swept, %d stale tasks removed", removed)
        except Exception:
            logger.exception("Error during periodic cleanup")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan context manager for startup and shutdown events
    """
    logger.info("Starting AnyTools API...")
    cleanup_temp_files()
    logger.info("Temporary files cleaned up (older than %s minutes)", 10)

    cleanup_task = asyncio.create_task(periodic_cleanup())
    logger.info("Periodic cleanup task started (every 5 minutes)")

    yield

    logger.info("Shutting down AnyTools API...")
    cleanup_task.cancel()
    try:
        await cleanup_task
    except asyncio.CancelledError:
        pass
    cleanup_temp_files()
    logger.info("Cleanup completed")


# Initialize FastAPI app
app = FastAPI(
    title=API_TITLE,
    version=API_VERSION,
    description=API_DESCRIPTION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# Configure CORS (origins come from CORS_ORIGINS env var; see config.py)
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=CORS_ALLOW_CREDENTIALS,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def enforce_max_upload_size(request: Request, call_next):
    """
    Reject requests whose Content-Length exceeds MAX_FILE_SIZE before reading
    the body. Multipart overhead is counted, but it's small enough that the
    bound stays effective.
    """
    content_length = request.headers.get("content-length")
    if content_length is not None:
        try:
            if int(content_length) > MAX_FILE_SIZE:
                return JSONResponse(
                    status_code=413,
                    content={
                        "success": False,
                        "message": (
                            f"Request body too large. Maximum size is "
                            f"{MAX_FILE_SIZE // (1024 * 1024)} MB."
                        ),
                    },
                )
        except ValueError:
            pass  # malformed header — let the framework return 400 later
    return await call_next(request)


# Health check endpoint
@app.get("/", tags=["Health"])
async def root():
    """
    Health check endpoint
    """
    return {
        "status": "healthy",
        "message": "AnyTools API is running",
        "version": API_VERSION,
        "docs": "/docs",
    }


@app.get("/health", tags=["Health"])
async def health_check():
    """
    Detailed health check endpoint
    """
    return {
        "status": "healthy",
        "api": "AnyTools",
        "version": API_VERSION,
        "endpoints": {
            "video": "/api/v1/video",
            "image": "/api/v1/image",
            "pdf": "/api/v1/pdf",
            "regex": "/api/v1/regex",
            "units": "/api/v1/units",
            "word-counter": "/api/v1/word-counter",
            "qrcode": "/api/v1/qrcode",
            "barcode": "/api/v1/barcode",
            "code-formatter": "/api/v1/code-formatter",
            "code-minifier": "/api/v1/code-minifier",
            "html-formatter": "/api/v1/html-formatter",
            "html-validator": "/api/v1/html-validator",
            "html-minifier": "/api/v1/html-minifier",
            "css-formatter": "/api/v1/css-formatter",
            "css-minifier": "/api/v1/css-minifier",
            "js-formatter": "/api/v1/js-formatter",
            "js-minifier": "/api/v1/js-minifier",
            "js-validator": "/api/v1/js-validator",
            "json-formatter": "/api/v1/json-formatter",
            "json-minifier": "/api/v1/json-minifier",
            "json-validator": "/api/v1/json-validator",
            "lorem-ipsum": "/api/v1/lorem-ipsum",
            "xml-formatter": "/api/v1/xml-formatter",
            "xml-minifier": "/api/v1/xml-minifier",
            "xml-validator": "/api/v1/xml-validator",
            "py-validator": "/api/v1/py-validator",
            "text-extractor": "/api/v1/text-extractor",
            "palette-generator": "/api/v1/palette-generator",
            "gradient-generator": "/api/v1/gradient-generator",
        },
    }


# Include routers with /api/v1 prefix
app.include_router(video.router, prefix="/api/v1")
app.include_router(audio.router, prefix="/api/v1")
app.include_router(image.router, prefix="/api/v1")
app.include_router(pdf.router, prefix="/api/v1")
app.include_router(regex.router, prefix="/api/v1")
app.include_router(units.router, prefix="/api/v1")
app.include_router(qrcode.router, prefix="/api/v1")
app.include_router(barcode.router, prefix="/api/v1")
app.include_router(code_formatter.router, prefix="/api/v1")
app.include_router(code_minifier.router, prefix="/api/v1")
app.include_router(html_formatter.router, prefix="/api/v1")
app.include_router(html_validator.router, prefix="/api/v1")
app.include_router(html_minifier.router, prefix="/api/v1")
app.include_router(css_formatter.router, prefix="/api/v1")
app.include_router(css_minifier.router, prefix="/api/v1")
app.include_router(js_formatter.router, prefix="/api/v1")
app.include_router(js_minifier.router, prefix="/api/v1")
app.include_router(js_validator.router, prefix="/api/v1")
app.include_router(json_formatter.router, prefix="/api/v1")
app.include_router(json_minifier.router, prefix="/api/v1")
app.include_router(json_validator.router, prefix="/api/v1")
app.include_router(json_data_generator.router, prefix="/api/v1")
app.include_router(lorem_ipsum.router, prefix="/api/v1")
app.include_router(xml_formatter.router, prefix="/api/v1")
app.include_router(xml_minifier.router, prefix="/api/v1")
app.include_router(xml_validator.router, prefix="/api/v1")
app.include_router(py_validator.router, prefix="/api/v1")
app.include_router(text.router, prefix="/api/v1")
app.include_router(text_extractor.router, prefix="/api/v1")
app.include_router(word_counter.router, prefix="/api/v1")
app.include_router(accent_remover.router, prefix="/api/v1")
app.include_router(case_converter.router, prefix="/api/v1")
app.include_router(slug.router, prefix="/api/v1")
app.include_router(color.router, prefix="/api/v1")
app.include_router(palette_generator.router, prefix="/api/v1")
app.include_router(gradient_generator.router, prefix="/api/v1")
app.include_router(hash.router, prefix="/api/v1")
app.include_router(password.router, prefix="/api/v1")
app.include_router(security.router, prefix="/api/v1")
app.include_router(url_encoder.router, prefix="/api/v1")
app.include_router(uuid_generator.router, prefix="/api/v1")
app.include_router(number_converter.router, prefix="/api/v1")
app.include_router(base64_api.router, prefix="/api/v1")
app.include_router(csv_converter.router, prefix="/api/v1")
app.include_router(tasks_router, prefix="/api/v1")


# Download endpoint for processed files
@app.get("/api/v1/download/{filename:path}", tags=["Download"])
async def download_file(filename: str):
    """
    Download a processed file from temporary storage
    """
    temp_root = TEMP_DIR.resolve()
    try:
        file_path = (temp_root / filename).resolve()
    except (OSError, RuntimeError):
        return JSONResponse(
            status_code=404, content={"success": False, "message": "File not found"}
        )

    # Reject any path that escapes TEMP_DIR via .. or symlinks
    if not file_path.is_relative_to(temp_root):
        return JSONResponse(
            status_code=404, content={"success": False, "message": "File not found"}
        )

    if not file_path.is_file():
        return JSONResponse(
            status_code=404, content={"success": False, "message": "File not found"}
        )

    return FileResponse(
        path=file_path, filename=file_path.name, media_type="application/octet-stream"
    )


# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """
    Global exception handler for unexpected errors.

    The exception is logged server-side with full traceback; clients only
    receive a generic message so internal details aren't disclosed.
    """
    logger.exception("Unhandled exception on %s %s", request.method, request.url.path)
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "message": "Internal server error",
        },
    )


if __name__ == "__main__":
    logging.basicConfig(
        level=logging.DEBUG if DEBUG else logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
    )
    uvicorn.run("app.main:app", host=HOST, port=PORT, reload=DEBUG)
