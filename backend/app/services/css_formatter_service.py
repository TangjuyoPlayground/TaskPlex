"""
CSS formatting service
"""

from app.models.css_formatter import CSSFormatterResponse
from app.services.code_formatter_service import _format_css


def format_css(css: str, indent_size: int = 2, indent_char: str = " ") -> CSSFormatterResponse:
    """
    Format CSS code

    Args:
        css: CSS code to format
        indent_size: Indentation size
        indent_char: Indentation character

    Returns:
        CSSFormatterResponse with formatted CSS
    """
    if not css or not css.strip():
        return CSSFormatterResponse(
            success=False,
            message="CSS cannot be empty",
            result="",
            original_size=0,
            result_size=0,
        )

    original_size = len(css)

    try:
        formatted = _format_css(css, indent_size, indent_char)
        result_size = len(formatted)

        return CSSFormatterResponse(
            success=True,
            message="CSS formatted successfully",
            result=formatted,
            original_size=original_size,
            result_size=result_size,
        )

    except Exception as e:
        return CSSFormatterResponse(
            success=False,
            message=f"Error formatting CSS: {str(e)}",
            result=css,
            original_size=original_size,
            result_size=original_size,
        )
