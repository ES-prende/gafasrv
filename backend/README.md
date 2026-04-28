# SILUETA Backend (FastAPI)

ML + processing service for SILUETA.

## Setup

```bash
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Visit http://localhost:8000/health
