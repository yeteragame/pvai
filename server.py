"""PVAI API server. Provider-dependent operations fail closed when credentials are absent."""
import os, uuid, time
from typing import Optional
from fastapi import FastAPI, HTTPException, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
import httpx

BASE=os.path.dirname(os.path.abspath(__file__))
app=FastAPI(title="PVAI API",version="1.0.0",docs_url="/api/docs",redoc_url=None)

class ChatInput(BaseModel):
    message: str = Field(min_length=1,max_length=30000)
class JobInput(BaseModel):
    prompt: str = Field(min_length=1,max_length=12000)

@app.get('/api/health')
async def health():
    return {"status":"ok","service":"pvai-api","time":int(time.time())}

@app.get('/api/public-config')
async def public_config():
    # Only publishable client values are exposed. Never return server secrets.
    return {"supabase_url":os.getenv('SUPABASE_URL',''),"supabase_publishable_key":os.getenv('SUPABASE_PUBLISHABLE_KEY',os.getenv('SUPABASE_ANON_KEY',''))}

@app.post('/api/v1/chat')
async def chat(body:ChatInput):
    key=os.getenv('GEMINI_API_KEY')
    if key:
        model=os.getenv('GEMINI_MODEL','gemini-2.5-flash')
        url=f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent'
        async with httpx.AsyncClient(timeout=60) as client:
            r=await client.post(url,params={'key':key},json={'contents':[{'parts':[{'text':body.message}]}]})
        if r.status_code>=400: raise HTTPException(status_code=502,detail=f'Gemini provider error ({r.status_code}). Check provider key, model access and quota.')
        data=r.json(); parts=data.get('candidates',[{}])[0].get('content',{}).get('parts',[])
        reply=''.join(p.get('text','') for p in parts)
        if not reply: raise HTTPException(status_code=502,detail='Provider returned no text response.')
        return {'reply':reply,'provider':'gemini','model':model}
    raise HTTPException(status_code=503,detail='No supported chat provider is configured. Add GEMINI_API_KEY to the server environment to enable live chat.')

@app.post('/api/v1/studios/{studio_id}/jobs')
async def create_studio_job(studio_id:str,body:JobInput):
    allowed={'image','video','audio','music','voice','avatar','3d','animation','design','document','presentation','podcast','story','game','diagram'}
    if studio_id not in allowed: raise HTTPException(status_code=404,detail='Unknown studio.')
    # Do not return a fake job. Adapters must be configured and implemented per provider.
    raise HTTPException(status_code=503,detail=f'{studio_id} generation adapter is not configured. No job was created and no credits were charged.')

@app.get('/api/v1/system/readiness')
async def readiness():
    return {'auth_configured':bool(os.getenv('SUPABASE_URL') and (os.getenv('SUPABASE_PUBLISHABLE_KEY') or os.getenv('SUPABASE_ANON_KEY'))),'chat_provider_configured':bool(os.getenv('GEMINI_API_KEY')),'studios':'provider-adapter-required','payments':'gateway-credentials-required'}

app.mount('/assets',StaticFiles(directory=os.path.join(BASE,'assets')),name='assets')
@app.get('/')
async def index(): return FileResponse(os.path.join(BASE,'index.html'))
