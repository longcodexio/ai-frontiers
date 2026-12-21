# AI Frontiers

AI Frontiers keeps up with AI research automatically. A scheduled crawler collects new arXiv papers, Claude summarizes, categorizes, and scores each one, and the results are searchable through a REST API and a Next.js web app.

## Features

- **Scheduled collection**: an arXiv crawler that runs on an interval (APScheduler)
- **LLM processing**: Claude writes a summary, extracts keywords and entities, assigns a category, and scores importance; titles and summaries can also be translated
- **Vector embeddings**: generated with Sentence Transformers and stored in PostgreSQL with pgvector
- **Search**: vector, full-text, and hybrid search, plus suggestions, tags, categories, and related content
- **Web app**: home, search, categories, popular, and detail pages
- **Tests and CI**: pytest, Jest, and Playwright, run by GitHub Actions

## Architecture

```mermaid
flowchart LR
    arXiv["arXiv API"] --> Crawler["Crawler (APScheduler, aiohttp)"]
    Crawler --> DB[("PostgreSQL + pgvector")]
    DB --> NLP["Processing: Claude API + Sentence Transformers"]
    NLP --> DB
    DB --> API["FastAPI"]
    Redis[("Redis cache")] <--> API
    API --> Web["Next.js web app"]
```

## Project structure

| Path | Purpose |
|:--|:--|
| `crawler/` | arXiv crawler and scheduler |
| `processing/` | Claude processing and embedding generation |
| `api/` | FastAPI backend, search service, database migrations (Alembic) |
| `frontend/` | Next.js web app, Jest tests, Playwright end-to-end tests |
| `deployment/` | Database init scripts and Nginx configuration |
| `docs/` | API reference, target architecture, and deployment guides |

## Quick start

Requirements: Python 3.11+, Node.js 18+, Docker with Docker Compose.

```bash
git clone https://github.com/longcodexio/ai-frontiers.git
cd ai-frontiers

# Database and cache
docker compose up -d postgres redis

# Backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env    # then set ANTHROPIC_API_KEY and the database settings
cd api
alembic upgrade head
uvicorn main:app --reload
```

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

- Web app: http://localhost:3000
- API documentation: http://localhost:8000/docs

The credentials in the Docker Compose files are development defaults. Set your own before deploying.

## Tests

```bash
# Backend (from the api directory)
pytest

# Frontend (from the frontend directory)
npm test
npm run test:e2e
```

## Not implemented yet

- Sources other than arXiv
- Personalized recommendations
- Knowledge graph
- Production monitoring and alerts

`docs/architecture.md` describes the target design, which goes beyond what is implemented today.
