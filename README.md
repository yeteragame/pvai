# VIMINEX AI — fresh product foundation

**Brand:** VIMINEX AI  
**Tagline:** Your World. Your AI. Your Intelligence.  
**Footer:** Powered By VishalMinoteAI

This is a new implementation foundation. It does not reuse the old VIMINEX/PVAI UI.

## What is included
- New responsive workspace shell and 3D brand mark.
- Try App First entry (workspace exploration; no fake AI output).
- Login / Sign Up interface wired to Supabase Auth configuration.
- Dedicated Switch Account entry in the profile menu.
- Chat streaming client contract.
- FastAPI backend with health/config endpoints and provider adapter registry.
- Render environment template and integration checklist.

## Important integration boundary
No provider credentials were supplied with this project. Therefore real external AI generation cannot be activated yet. Add credentials to Render Environment Variables. Only implemented adapters can be activated by configuration; adding a key does not automatically integrate an arbitrary provider.

## Local development
Backend:
```bash
cd backend
python -m venv .venv
# activate the venv
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Frontend:
```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE_URL` for the frontend and backend environment variables from `.env.example`.
Never put secret provider keys in frontend `VITE_*` variables.

## Current scope status
The workspace shell and API foundation are implemented. Individual studios, production auth provider setup, database migrations, payments, provider-specific generation adapters, job workers, admin permissions, and end-to-end verification remain implementation/integration tasks. Do not advertise them as live until configured and tested.
