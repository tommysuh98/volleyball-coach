from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.routes import health

app = FastAPI(title="Volleyball Coach API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
