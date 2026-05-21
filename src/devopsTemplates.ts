export interface DevOpsTemplate {
  filename: string;
  language: string;
  description: string;
  code: string;
}

export const DEVOPS_TEMPLATES: DevOpsTemplate[] = [
  {
    filename: "Dockerfile.orchestrator",
    language: "dockerfile",
    description: "Dockerfile optimisé pour le microservice FastAPI Orchestrator central (sans GPU pour économiser).",
    code: `# Utiliser une image Python légère
FROM python:3.10-slim

WORKDIR /app

# Installer les dépendances système
RUN apt-get update && apt-get install -y --no-install-recommends \\
    curl \\
    build-essential \\
    && rm -rf /var/lib/apt/lists/*

# Copier les fichiers requis
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Exposer le port FastAPI
EXPOSE 8000

# Lancer l'application avec Uvicorn
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`
  },
  {
    filename: "docker-compose.yml",
    language: "yaml",
    description: "Orchestration locale avec GPU passthrough pour le Music AI & Voice AI avec file d'attente Redis.",
    code: `version: "3.8"

services:
  # Cerveau central
  api-orchestrator:
    build:
      context: ./orchestrator
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    environment:
      - REDIS_URL=redis://redis-queue:6379/0
      - DATABASE_URL=postgresql://user:pass@postgres-db:5432/soulwave
    depends_on:
      - redis-queue
      - postgres-db

  # Queue Redis pour les tâches asynchrones
  redis-queue:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  # Base de données PostgreSQL
  postgres-db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
      - POSTGRES_DB=soulwave
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  # Worker Spécialisé avec support GPU NVIDIA
  music-ai-worker:
    build: ./workers/music_ai
    environment:
      - REDIS_URL=redis://redis-queue:6379/0
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: all
              capabilities: [gpu]
    depends_on:
      - redis-queue

volumes:
  postgres_data:`
  },
  {
    filename: "orchestrator_main.py",
    language: "python",
    description: "Code Python FastAPI minimal pour l'API Gateway et l'orchestration asynchrone des Workers.",
    code: `from fastapi import FastAPI, BackgroundTasks, HTTPException
from pydantic import BaseModel
import redis
import json
import uuid

app = FastAPI(title="SoulWave Orchestrator API", version="2.4")
r = redis.Redis(host='redis-queue', port=6379, db=0)

class EmotionRequest(BaseModel):
    prompt: str
    voice_model: str = "Féminin"
    intensity: int = 85

def dispatch_to_workers(job_id: str, prompt: str, voice_model: str, intensity: int):
    # Étape 1 : Publier pour l'Emotion Engine
    r.publish("emotion_jobs", json.dumps({"job_id": job_id, "prompt": prompt}))
    
    # L'Orchestrateur attend ensuite les callbacks Redis ou WebSockets
    # pour déclencher séquentiellement Lyrics AI, Music AI, Voice AI, etc.
    print(f"[ORCHESTRATOR] Job {job_id} initié avec succès.")

@app.post("/v1/generate")
async def generate_song(payload: EmotionRequest, background_tasks: BackgroundTasks):
    job_id = str(uuid.uuid4())
    
    # Enregistrer l'état du job dans Redis cache
    r.set(f"job:{job_id}:status", "queued")
    
    # Lancer l'orchestration en arrière-plan (non-bloquant pour le client)
    background_tasks.add_task(
        dispatch_to_workers, 
        job_id, 
        payload.prompt, 
        payload.voice_model, 
        payload.intensity
    )
    
    return {
        "status": "queued",
        "job_id": job_id,
        "message": "Orchestration démarrée. Suivez la progression via /v1/status/{job_id}"
    }

@app.get("/v1/status/{job_id}")
async def get_status(job_id: str):
    status = r.get(f"job:{job_id}:status")
    if not status:
        raise HTTPException(status_code=404, detail="Job non trouvé")
    return {"job_id": job_id, "status": status.decode('utf-8')}`
  }
];
