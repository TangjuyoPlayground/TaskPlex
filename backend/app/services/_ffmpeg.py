"""
Shared FFmpeg helpers — encoder detection.

Cached so the `ffmpeg -encoders` subprocess only runs once per process.
"""

from functools import lru_cache
import subprocess

# Preference order for H.264 encoders.
_H264_ENCODERS = ("libx264", "libopenh264", "h264_vaapi")


@lru_cache(maxsize=1)
def get_available_h264_encoder() -> str | None:
    """
    Return the first available H.264 encoder on the system, or None.

    The result is cached for the lifetime of the process — encoder
    availability does not change at runtime.
    """
    try:
        result = subprocess.run(["ffmpeg", "-encoders"], capture_output=True, text=True)
        available = result.stdout
    except Exception:
        return None

    for encoder in _H264_ENCODERS:
        if encoder in available:
            return encoder
    return None
