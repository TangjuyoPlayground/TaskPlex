# Backend Review — Findings & Action Plan

Tracking doc for the backend audit. Items are grouped by priority. Check off as completed.

---

## P0 — Security & correctness (do first)

- [x] **Path traversal on `/api/v1/download/{filename:path}`** — `backend/app/main.py:240`
  The `:path` converter allows `..` and `/`. A request like `/api/v1/download/../../etc/passwd` could escape `TEMP_DIR`. Fix by resolving the path and checking `is_relative_to(TEMP_DIR)`.

- [x] **Global exception handler leaks internals** — `backend/app/main.py:254-266`
  Returns `f"Internal server error: {str(exc)}"` to the client. Replace with a generic message and log the trace server-side. *(Also wired `logging` into `main.py` and `file_handler.py`.)*

- [x] **CORS env var is silently dropped** — `backend/app/main.py:125-131`
  `docker-compose.yml:12` sets `CORS_ORIGINS=...` but the app hardcodes `allow_origins=["*"]` with `allow_credentials=True`. Parse the env var in `config.py` and pass it through. *(Wildcard `*` now auto-disables credentials so the browser doesn't reject the combination.)*

- [x] **Docker/TEMP_DIR mismatch (data loss bug)** — `backend/Dockerfile:28`, `docker-compose.yml:8`, `backend/app/config.py:26`
  Dockerfile creates `/app/temp_files`, compose mounts the persistent volume there, but `TEMP_DIR` defaults to `/app/temp`. The volume is unused. Either set `TEMP_DIR=/app/temp_files` in compose, or change the default. *(Set `TEMP_DIR=/app/temp_files` in compose; local dev still uses `BASE_DIR/temp`.)*

- [x] **Python version inconsistency** — `Dockerfile` uses `python:3.11-slim`, `pyproject.toml` targets `py311`, `README.md:40` says Python 3.12. Pick one. *(Aligned everything to 3.12.)*

## P1 — Hardening (this sprint)

- [x] **`MAX_FILE_SIZE` is defined but never enforced** — `backend/app/config.py:23`
  Every upload streams without size checks. Enforce on the upload stream or via middleware. *(Both: `Content-Length` middleware in `main.py` rejects oversized requests with 413; `save_upload_file` streams in chunks and bails as a backstop for chunked uploads.)*

- [x] **ReDoS on user-supplied regex** — `backend/app/services/regex_service.py:39`
  Compiles and runs arbitrary user regex with no timeout. Add pattern-length cap and run with `asyncio.wait_for` in an executor. *(Caps: pattern 1000 chars, test strings 10k chars × 50 max. Router wraps execution in `asyncio.to_thread` + 2s timeout — frees the event loop even if a pattern is still pathological.)*

- [x] **DoS on JSON data generator** — `backend/app/services/json_data_generator_service.py:102`
  `rstr.xeger(user_pattern)` runs up to 1000 times. Cap pattern complexity / iterations / total runtime. *(Caps: template 50k chars, per-pattern 200 chars, 20 placeholders/string. Router wraps in `asyncio.to_thread` + 5s timeout.)*

- [x] **PBKDF2 iterations are obsolete** — `backend/app/services/encryption_service.py:33`
  100k iterations; OWASP 2024+ guidance is 600k for PBKDF2-SHA256. Bump with a version byte prefix so old files stay decryptable (or accept breakage and document it). *(Hard bump to 600k; no backward compat. Stale 100k-era `.encrypted` files in `backend/temp/` were removed.)*

- [x] **FFmpeg concat file lives in TEMP_DIR** — `backend/app/services/video_service.py:488`
  Periodic cleanup may delete it mid-encode. Use `tempfile.NamedTemporaryFile` instead. *(Both sync and async variants now use `tempfile.NamedTemporaryFile` in the system temp dir.)*

- [x] **`cleanup_old_tasks` is never scheduled** — `backend/app/tasks/store.py:204`
  In-memory Task objects and subscriber queues leak forever. Wire into the existing periodic cleanup loop in `main.py:74`. *(Called every 5 min alongside the file sweep; count logged.)*

- [x] **Blocking work in async endpoints** — image/PDF/audio services
  `compress_video`, `convert_video`, `rotate_video`, `extract_audio`, `pdf_service.*`, and most image ops are synchronous but called from `async def` handlers. Wrap with `asyncio.to_thread(...)` so they don't stall the event loop. *(Wrapped every heavy call in `api/image.py`, `api/video.py` (sync paths), `api/pdf.py`, `api/audio.py`, `api/csv_converter.py`, `api/security.py`, `api/qrcode.py`. Also wrapped `shutil.make_archive` in `api/pdf.py`.)*

- [x] **Inconsistent cancellation handling** — `backend/app/services/video_service_async.py`
  `merge_videos_with_progress` polls `task.status == CANCELLED` and kills the subprocess; `compress`/`convert` only react to `asyncio.CancelledError`. Unify. *(Extracted `_is_cancelled` + `_kill_process` helpers; all three flows now poll cancellation in the read loop and after `communicate()`.)*

## P2 — Refactor / dedup

- [ ] **Formatter/minifier sprawl** — each language has 4 implementations
  Dedicated `<lang>_formatter_service.py`, `<lang>_minifier_service.py`, plus `code_formatter_service` and `code_minifier_service` reimplementing the same logic inline. Collapse to one module each.

- [x] **`get_available_h264_encoder` duplicated and uncached** — `backend/app/services/video_service.py:16` and `video_service_async.py:19`
  Spawns `ffmpeg -encoders` subprocess on every request. Move to a shared module with `@lru_cache`. *(New `app/services/_ffmpeg.py` with `@lru_cache(maxsize=1)`; both services re-export the symbol.)*

- [ ] **Router boilerplate** — ~15 lines × ~40 endpoints
  Validate format → save upload → call service → 500-if-fail → finally delete. Extract into a FastAPI `Depends(...)` that yields a saved `Path` and cleans up.

- [x] **Image RGBA→RGB-for-JPEG dance repeated 7×** — `backend/app/services/image_service.py`
  In `compress_image`, `convert_image`, `rotate_image`, `resize_image`, `flip_image`, `adjust_image`, `images_to_pdf`. Extract to `_ensure_jpeg_compatible(img)`. *(Extracted as `_flatten_to_rgb` in image_service; all 7 sites refactored, plus the `pdf_service.images_to_pdf` site that did the same dance.)*

- [x] **`validate_audio_format` is misplaced** — `backend/app/api/audio.py:22`
  Belongs in `backend/app/utils/validators.py` with the other validators. *(Moved; `SUPPORTED_AUDIO_FORMATS` added to `config.py`.)*

- [x] **Stale merge artifacts** — `backend/app/api/pdf.py` lines 66, 109, 203
  Three docstrings contain `# ... (reste inchangé) ...` leftovers. *(Removed.)*

- [x] **Unused request models** — `backend/app/models/resize_image.py`, `rotate_image.py`, `rotate_video.py`
  Endpoints use `Form(...)` directly. Delete. *(Deleted.)*

- [x] **`BackgroundTasks` param unused** — `api/video.py:390,431,475`, `api/pdf.py:283`
  Declared but never called. The code uses `asyncio.create_task` instead. Remove. *(Dropped from all 4 sites and the imports.)*

- [x] **`task_store` mixes `threading.Lock` with asyncio** — `backend/app/tasks/store.py:28`
  No threads involved. Use `asyncio.Lock` or drop the lock. *(Dropped the lock entirely — store mutations happen between awaits on the event loop and are atomic.)*

## P3 — Quality polish

- [x] **`print()` for logging** — `main.py:82-111`, `api/pdf.py:252,260`, `services/pdf_service.py:52`, `utils/file_handler.py:101,115`
  Switch to the `logging` module. *(All converted; the B904 ruff cleanup also stopped a few exception-message leaks in `api/pdf.py`.)*

- [x] **Ruff config only enables import-sorting** — `backend/pyproject.toml`
  `select=["I"]` only. Add `"E","F","B","UP"` for real lint coverage. *(Enabled E/W/F/B/UP. Pragmatic ignores: E501, B008 (FastAPI Depends), UP007 (allow both Union styles), E741 (HSL `l` lightness). Per-file E402 ignore for the two service modules with optional-import try/except blocks. Auto-fixed 258 issues; hand-fixed 12 (B904 raise-from, F841 dead vars, F401 stray import, B007 unused loop var). `ruff check` now passes clean.)*

- [ ] **Dependencies split across `requirements.txt` and `pyproject.toml`** — consolidate to PEP 621 in `pyproject.toml`.

- [x] **Download filename is the UUID/timestamp blob** — `backend/app/main.py:241`
  Users download `20260525_..._video_audio.mp3` instead of `video_audio.mp3`. Strip the prefix or store an original-name map. *(Partial: `/download` now serves `file_path.name` instead of the URL `filename`, which strips the directory prefix used by split-PDF zips. Full original-name mapping is a separate change — UUID prefix still present.)*
