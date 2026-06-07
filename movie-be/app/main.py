from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app import models
from app.api.movie_router import MovieRouter
from app.api.profile_router import ProfileRouter
from app.api.genre_router import GenreRouter
from app.api.director_router import DirectorRouter
from app.api.actor_router import ActorRouter
from app.db import engine

app = FastAPI(title="Movie Explorer API", description="Swagger UI auto-generated")

# Allow React frontend to fetch data
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend URL
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(MovieRouter().router, prefix="/api")
app.include_router(ProfileRouter().router, prefix="/api")
app.include_router(GenreRouter().router, prefix="/api")
app.include_router(DirectorRouter().router, prefix="/api")
app.include_router(ActorRouter().router, prefix="/api")

