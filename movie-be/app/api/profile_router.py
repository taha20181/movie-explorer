import logging
from typing import List, Literal

from fastapi import APIRouter, Depends, Response, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.db import get_db
from app.models import Movie, Actor, Director
from app.schemas import Profile


class ProfileRouter:
    @property
    def router(self):
        profile_router = APIRouter(prefix="/profile")

        @profile_router.get("/{profile_id}", response_model=Profile)
        def get_profile(profile_id: int, profile_type: Literal["director", "actor"] = Query(...), db: Session = Depends(get_db)):
            model = Actor if profile_type == "actor" else Director
            stmt = (
                select(model)
                .options(
                    selectinload(model.movies).selectinload(Movie.director),
                    selectinload(model.movies).selectinload(Movie.actors),
                    selectinload(model.movies).selectinload(Movie.genres),
                )
                .where(model.id == profile_id)
            )

            profile = db.scalar(stmt)
            return profile
        
        return profile_router
