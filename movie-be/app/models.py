from app.db import Base
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import Integer, String, ForeignKey, Table, Float, Column

movie_actor = Table(
    'movie_actor', Base.metadata,
    Column('movie_id', Integer, ForeignKey('movies.id'), primary_key=True),
    Column('actor_id', Integer, ForeignKey('actors.id'), primary_key=True)
)

movie_genre = Table(
    'movie_genre', Base.metadata,
    Column('movie_id', Integer, ForeignKey('movies.id'), primary_key=True),
    Column('genre_id', Integer, ForeignKey('genres.id'), primary_key=True)
)

class Movie(Base):
    __tablename__ = "movies"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(length=200))
    release_year: Mapped[str] = mapped_column(String(length=4))
    rating: Mapped[float] = mapped_column(Float)
    director_id: Mapped[int] = mapped_column(Integer, ForeignKey("directors.id"))
    thumbnail: Mapped[str] = mapped_column(String(length=1000))
    overview: Mapped[str] = mapped_column(String(length=1000))

    director = relationship("Director", backref="movies")
    actors = relationship("Actor", secondary=movie_actor, back_populates="movies")
    genres = relationship("Genre", secondary=movie_genre, back_populates="movies")

class Director(Base):
    __tablename__ = "directors"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(length=100))

class Actor(Base):
    __tablename__ = "actors"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(length=100))

    movies = relationship("Movie", secondary="movie_actor", back_populates="actors")

class Genre(Base):
    __tablename__ = "genres"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(length=50))

    movies = relationship("Movie", secondary=movie_genre, back_populates="genres")
    