import logging
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Movie, Genre, Actor, Director
from app.schemas import MovieRecord, MovieCreate


class MovieRouter:
    @property
    def router(self):
        movie_router = APIRouter(prefix="/movies")

        @movie_router.get("/")
        def get_all(genre: str | None = None, actor: str | None = None, director: str | None = None, year: str | None = None, db: Session = Depends(get_db)) -> List[MovieRecord]:
            query = select(Movie)
            if genre:
                query = query.join(Movie.genres).where(Genre.name.icontains(genre))
            if actor:
                query = query.join(Movie.actors).where(Actor.name.icontains(actor))
            if director:
                query = query.join(Movie.director).where(Director.name.icontains(director))
            if year:
                query = query.where(Movie.release_year.icontains(year))
                
            result = db.execute(query.order_by(Movie.id.desc()))
            movies = result.scalars().all()
            return movies

        @movie_router.get("/{movie_id}", response_model=MovieRecord)
        def get_movie(movie_id: int, db: Session = Depends(get_db)):
            result = db.execute(
                select(Movie).where(Movie.id == movie_id)
            )
            movie = result.scalar_one_or_none()
            if not movie:
                raise HTTPException(404, {"message": "Movies not available!"})
            return movie
        
        @movie_router.post("/", response_model=MovieRecord, status_code=201)
        def create_movie(movie: MovieCreate, db: Session = Depends(get_db)):
            # 1. Validate the Director exists
            director = db.scalar(select(Director).where(Director.id == movie.director_id))
            if not director:
                raise
            
            # 2. Fetch the corresponding Genre and Actor objects based on the provided IDs
            genres = db.scalars(select(Genre).filter(Genre.id.in_(movie.genre_ids))).all()
            actors = db.scalars(select(Actor).filter(Actor.id.in_(movie.actor_ids))).all()

            # 3. Create the SQLAlchemy model instance
            new_movie = Movie(
                title=movie.title,
                release_year=movie.release_year,
                rating=movie.rating,
                thumbnail=movie.thumbnail,
                overview=movie.overview,
                director_id=movie.director_id,
                genres=genres,
                actors=actors
            )
            
            # 4. Save to database
            db.add(new_movie)
            db.commit()
            db.refresh(new_movie)
            
            return new_movie

        return movie_router
