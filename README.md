# TaskPlex

An open-source utility suite for processing Videos, Images, and PDFs, available as a web application via Docker.

## Features

### Video Tools
- **Compression**: Reduce file size while maintaining quality with real-time progress tracking (SSE)
- **Conversion**: Convert between MP4, AVI, MKV, MOV, and more
- **Preview**: Built-in video player to preview results

### Image Tools
- **Optimization**: Compress JPG, PNG, WEBP images
- **Conversion**: Change image formats instantly
- **Comparison**: Visual Before/After comparison slider

### PDF Tools
- **Merge**: Combine multiple PDFs into one
- **Split**: Extract pages or split documents
- **Compress**: Optimize PDF file size
- **Organize**: Drag & Drop interface to reorder, rotate, or delete pages
- **Preview**: Built-in PDF viewer with page navigation

### Developer Tools
- **Regex Tester**: Real-time regular expression testing with visual highlighting
- **Unit Converter**: Convert between units (length, mass, temperature, speed, etc.)

### User Experience
- **Smart Search**: Multilingual search across all modules (English, French, Spanish)
- **Favorites System**: Pin your most-used tools for quick access
- **Dark Mode**: Full dark theme support
- **Responsive Design**: Works on desktop and mobile

---

## Architecture

- **Frontend**: React 19, Vite, TailwindCSS v3, TypeScript, i18next
- **Backend**: Python 3.12, FastAPI, FFmpeg, Pillow, pypdf
- **Real-time**: Server-Sent Events (SSE) for progress tracking
- **Deployment**: Dockerized environment (Nginx + Uvicorn)

---

## Installation

```bash
docker-compose up --build
```

## Testing

### Frontend Tests

```bash
cd frontend

# Run all tests
npm run test:coverage

```

### Backend Tests

```bash
cd backend

# Run all tests
pytest

```

---

## Module System

All modules are defined in `frontend/src/config/modules.ts` with translations in `frontend/src/i18n/locales/`.

---

## Internationalization

TaskPlex supports English, French, and Spanish. Search works across all three languages.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## License

MIT License - Created by Tangjuyo.
