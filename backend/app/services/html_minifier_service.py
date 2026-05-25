"""
HTML minification service
"""

import re

from app.models.html_minifier import HTMLMinifierResponse
from app.services.code_minifier_service import _minify_html


def minify_html(html: str) -> HTMLMinifierResponse:
    """
    Minify HTML code

    Args:
        html: HTML code to minify

    Returns:
        HTMLMinifierResponse with minified HTML
    """
    if not html or not html.strip():
        return HTMLMinifierResponse(
            success=False,
            message="HTML cannot be empty",
            result="",
            original_size=0,
            result_size=0,
            compression_ratio=0.0,
        )

    original_size = len(html)

    try:
        minified = _minify_html(html)
        result_size = len(minified)

        compression_ratio = (
            ((original_size - result_size) / original_size * 100)
            if original_size > 0
            else 0.0
        )

        return HTMLMinifierResponse(
            success=True,
            message="HTML minified successfully",
            result=minified,
            original_size=original_size,
            result_size=result_size,
            compression_ratio=round(compression_ratio, 2),
        )

    except Exception as e:
        return HTMLMinifierResponse(
            success=False,
            message=f"Error minifying HTML: {str(e)}",
            result=html,
            original_size=original_size,
            result_size=original_size,
            compression_ratio=0.0,
        )
