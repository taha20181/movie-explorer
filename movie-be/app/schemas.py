from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime


class DirectorRecord(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str

class ActorRecord(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str

class GenreRecord(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    name: str

class MovieRecord(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    title: str
    release_year: str
    rating: float
    director: DirectorRecord
    actors: List[ActorRecord]
    genres: List[GenreRecord]
    thumbnail: str
    overview: Optional[str]

class MovieList(BaseModel):
    movies: List[MovieRecord]

class Profile(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    name: str
    movies: List[MovieRecord]

class MovieCreate(BaseModel):
    title: str
    release_year: int
    rating: Optional[float] = None
    overview: Optional[str] = None
    thumbnail: Optional[str] = None
    director_id: int
    genre_ids: List[int]
    actor_ids: List[int]

class DirectorCreate(BaseModel):
    name: str

class ActorCreate(BaseModel):
    name: str

class GenreCreate(BaseModel):
    name: str