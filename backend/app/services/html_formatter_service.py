"""
HTML formatting service
"""

import re

from app.models.html_formatter import HTMLFormatterResponse
from app.services.code_formatter_service import _format_html


def format_html(html: str, indent_size: int = 2, indent_char: str = " ") -> HTMLFormatterResponse:
    """
    Format HTML code

    Args:
        html: HTML code to format
        indent_size: Indentation size
        indent_char: Indentation character

    Returns:
        HTMLFormatterResponse with formatted HTML
    """
    if not html or not html.strip():
        return HTMLFormatterResponse(
            success=False,
            message="HTML cannot be empty",
            result="",
            original_size=0,
            result_size=0,
        )

    original_size = len(html)

    try:
        formatted = _format_html(html, indent_size, indent_char)
        result_size = len(formatted)

        return HTMLFormatterResponse(
            success=True,
            message="HTML formatted successfully",
            result=formatted,
            original_size=original_size,
            result_size=result_size,
        )

    except Exception as e:
        return HTMLFormatterResponse(
            success=False,
            message=f"Error formatting HTML: {str(e)}",
            result=html,
            original_size=original_size,
            result_size=original_size,
        )
