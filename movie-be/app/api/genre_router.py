import logging
from typing import List, Literal

from fastapi import APIRouter, Depends, Response, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.db import get_db
from app.models import Genre
from app.schemas import GenreCreate, GenreRecord


class GenreRouter:
    @property
    def router(self):
        genre_router = APIRouter(prefix="/genres")

        @genre_router.get("/", response_model=List[GenreRecord])
        def get_all(db: Session = Depends(get_db)):
            stmt = select(Genre)
            genres = db.scalars(stmt).all()

            return genres
        
        @genre_router.post("/", response_model=GenreRecord)
        def create_genre(genre: GenreCreate, db: Session = Depends(get_db)):
            new_genre = Genre(name=genre.name)
            db.add(new_genre)
            db.commit()
            db.refresh(new_genre)
            return new_genre
        
        return genre_router
