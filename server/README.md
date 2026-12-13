# Pulse Server (FastAPI)

Backend for the Pulse repair marketplace. Runs on Railway. Uses Supabase for data.

## Run locally
1. Copy `.env.example` to `.env` and fill in the values.
2. Create a virtual env and install deps:
   - `python -m venv .venv`
   - `.venv/Scripts/activate` (Windows) or `source .venv/bin/activate`
   - `pip install -r requirements.txt`
3. Run: `uvicorn main:app --reload --port 8000`
4. Open http://localhost:8000/health

## Supabase setup
Run `supabase_schema.sql` in the Supabase SQL editor to create tables, RLS policies, and storage buckets.

## Deploy to Railway
- Connect this folder's repo to Railway.
- Railway builds the Dockerfile automatically.
- Set the env vars from `.env.example` in the Railway dashboard.
