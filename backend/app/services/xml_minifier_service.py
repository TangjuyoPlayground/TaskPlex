"""
XML minification service
"""

import re
import xml.dom.minidom

from app.models.xml_minifier import XMLMinifierResponse


def minify_xml(xml_str: str) -> XMLMinifierResponse:
    """
    Minify XML code

    Args:
        xml_str: XML code to minify

    Returns:
        XMLMinifierResponse with minified XML
    """
    if not xml_str or not xml_str.strip():
        return XMLMinifierResponse(
            success=False,
            message="XML cannot be empty",
            result="",
            original_size=0,
            result_size=0,
            compression_ratio=0.0,
        )

    original_size = len(xml_str)

    try:
        # Parse XML to validate
        dom = xml.dom.minidom.parseString(xml_str)

        # Get XML as string without formatting
        minified = dom.toxml()

        # Remove extra whitespace between tags
        minified = re.sub(r">\s+<", "><", minified)
        minified = re.sub(r"\s+", " ", minified)
        minified = minified.strip()

        result_size = len(minified)

        compression_ratio = (
            ((original_size - result_size) / original_size * 100)
            if original_size > 0
            else 0.0
        )

        return XMLMinifierResponse(
            success=True,
            message="XML minified successfully",
            result=minified,
            original_size=original_size,
            result_size=result_size,
            compression_ratio=round(compression_ratio, 2),
        )

    except xml.parsers.expat.ExpatError as e:
        return XMLMinifierResponse(
            success=False,
            message=f"Invalid XML: {str(e)}",
            result=xml_str,
            original_size=original_size,
            result_size=original_size,
            compression_ratio=0.0,
        )
    except Exception as e:
        return XMLMinifierResponse(
            success=False,
            message=f"Error minifying XML: {str(e)}",
            result=xml_str,
            original_size=original_size,
            result_size=original_size,
            compression_ratio=0.0,
        )
