# Contributing to TaskPlex

## Setup

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

## Running Tests

```bash
# Backend
cd backend && pytest tests/ -v

# Frontend
cd frontend && npm run test
```

## Workflow

1. Branch from `main`: `git checkout -b feature/your-feature`
2. Make your changes and add tests
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`
4. Open a pull request using the PR template

## Code Style

- **Python**: Ruff (linting + formatting). Run `ruff check app/ tests/` and `ruff format app/ tests/`
- **TypeScript**: ESLint + Prettier. Run `npm run lint`
