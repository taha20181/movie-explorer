import logging
from typing import List, Literal

from fastapi import APIRouter, Depends, Response, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.db import get_db
from app.models import Actor
from app.schemas import ActorRecord, ActorCreate


class ActorRouter:
    @property
    def router(self):
        actor_router = APIRouter(prefix="/actors")

        @actor_router.get("/", response_model=List[ActorRecord])
        def get_all(db: Session = Depends(get_db)):
            stmt = select(Actor)
            actors = db.scalars(stmt).all()

            return actors
        
        @actor_router.post("/", response_model=ActorRecord)
        def create_actor(actor: ActorCreate, db: Session = Depends(get_db)):
            new_actor = Actor(name=actor.name)
            db.add(new_actor)
            db.commit()
            db.refresh(new_actor)
            return new_actor
        
        return actor_router
