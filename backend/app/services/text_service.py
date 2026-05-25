"""
Text formatting service utilities
"""

from app.models.text_formatter import TextFormatResponse


def format_literal_newlines(text: str) -> TextFormatResponse:
    """
    Replace literal escape sequences like '\\n' with real newlines.
    """
    try:
        original_size = len(text)

        normalized = text.replace("\\r\\n", "\\n")
        formatted = normalized.replace("\\n", "\n")

        return TextFormatResponse(
            success=True,
            message="Text formatted successfully",
            result=formatted,
            original_size=original_size,
            result_size=len(formatted),
        )
    except Exception as exc:
        return TextFormatResponse(
            success=False,
            message=f"Error formatting text: {exc}",
            result=None,
            original_size=None,
            result_size=None,
        )
