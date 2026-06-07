import logging
from typing import List, Literal

from fastapi import APIRouter, Depends, Response, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.db import get_db
from app.models import Director
from app.schemas import DirectorCreate, DirectorRecord


class DirectorRouter:
    @property
    def router(self):
        director_router = APIRouter(prefix="/directors")

        @director_router.get("/", response_model=List[DirectorRecord])
        def get_all(db: Session = Depends(get_db)):
            stmt = select(Director)
            dirs = db.scalars(stmt).all()

            return dirs
        
        @director_router.post("/", response_model=DirectorRecord)
        def create_director(director: DirectorCreate, db: Session = Depends(get_db)):
            new_dir = Director(name=director.name)
            db.add(new_dir)
            db.commit()
            db.refresh(new_dir)
            return new_dir
        
        return director_router
