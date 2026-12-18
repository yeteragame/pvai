# PVAI — Your World. Your AI. Your Intelligence.
Powered by VishalMinoteAI

This package contains the PVAI branded login-first web experience, guest workspace preview, 15 studio navigation/workspaces, FastAPI server, initial Supabase schema, and Render deployment blueprint.

## Important behavior
- First screen is Login / Create account.
- **Try App First** opens the post-login user workspace in guest preview. It is not a demo account and does not create fake authentication.
- Guest preview does not persist private account data or charge credits.
- Authentication requires a Supabase project and enabled Auth providers.
- Live chat currently has a real Gemini adapter when `GEMINI_API_KEY` is configured. Without it, the API returns an honest provider-unavailable error.
- Studio screens expose their workflows, but generation adapters are not yet implemented. They return HTTP 503 and do not create fake jobs or charge credits.
- Admin panel, payments, full provider registry/failover, mobile native builds, desktop packaging, agent execution, and remaining production systems are not complete in this package. Do not represent them as operational.

## Run locally
```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --reload
```
Open http://127.0.0.1:8000

## Supabase authentication
1. Create a Supabase project.
2. Run `database.sql` in the SQL Editor.
3. In Render/local server environment set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (or legacy `SUPABASE_ANON_KEY`).
4. Enable Email/Password and configure email verification in Supabase Auth.
5. Configure Google/Apple/Microsoft/GitHub OAuth in Supabase and add the exact redirect URL shown by your deployment.
6. Restart/redeploy the server.

The frontend only receives the publishable key. Never put Supabase `service_role` / secret key, provider API keys, Razorpay secret, or SMTP password in the browser or GitHub.

## Enable live Gemini chat
Set `GEMINI_API_KEY` as a server-side environment variable in Render. The current adapter uses `GEMINI_MODEL` (default `gemini-2.5-flash`). Confirm model availability, billing, quota and regional access in your Google AI account.

## Render
Connect the GitHub repository and use the included `render.yaml`. Add secrets in Render Environment settings, not in source files.

## Current implementation boundary
This is a real, runnable login-first web foundation and guest-preview workspace, not the complete PVAI master scope. A full release still needs implementation and testing of every listed provider adapter, studio job pipeline, admin RBAC/control center, subscriptions/webhooks, credit ledger, teams, marketplace, developer API, background workers, mobile/desktop apps, monitoring and operational recovery. No placeholder screen should be treated as a working external integration.
