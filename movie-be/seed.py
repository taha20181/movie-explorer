import sys
import os

# Ensure the 'app' module can be found
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.db import SessionLocal, engine
from app import models

def run_seed():
    print("Starting database bootstrap...")

    # 1. Drop and recreate all tables for a clean slate
    print("Clearing old database tables...")
    models.Base.metadata.drop_all(bind=engine)
    models.Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    try:
        print("🎬 Injecting Directors, Actors, and Genres...")
        
        # --- Create Directors ---
        nolan = models.Director(name="Christopher Nolan")
        villeneuve = models.Director(name="Denis Villeneuve")
        gerwig = models.Director(name="Greta Gerwig")
        
        # --- Create Actors ---
        leo = models.Actor(name="Leonardo DiCaprio")
        matthew = models.Actor(name="Matthew McConaughey")
        timothee = models.Actor(name="Timothée Chalamet")
        zendaya = models.Actor(name="Zendaya")
        margot = models.Actor(name="Margot Robbie")
        ryan = models.Actor(name="Ryan Gosling")
        
        # --- Create Genres ---
        scifi = models.Genre(name="Sci-Fi")
        action = models.Genre(name="Action")
        drama = models.Genre(name="Drama")
        comedy = models.Genre(name="Comedy")
        adventure = models.Genre(name="Adventure")

        # --- Create Movies ---
        print("Injecting Movies and connecting relationships...")
        movies = [
            models.Movie(
                title="Inception",
                release_year="2010",
                rating=8.8,
                overview="A mind-bending masterpiece that redefines the heist genre.",
                thumbnail="https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
                director=nolan,
                actors=[leo],
                genres=[scifi, action]
            ),
            models.Movie(
                title="Interstellar",
                release_year="2014",
                rating=8.6,
                overview="A visually stunning and emotionally grounding journey through space.",
                thumbnail="https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
                director=nolan,
                actors=[matthew, timothee],
                genres=[scifi, drama, adventure]
            ),
            models.Movie(
                title="Dune",
                release_year="2021",
                rating=8.0,
                overview="A sprawling, awe-inspiring adaptation of the classic novel.",
                thumbnail="https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
                director=villeneuve,
                actors=[timothee, zendaya],
                genres=[scifi, adventure]
            ),
            models.Movie(
                title="Barbie",
                release_year="2023",
                rating=7.0,
                overview="A surprisingly deep, hilarious, and visually vibrant film.",
                thumbnail="https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
                director=gerwig,
                actors=[margot, ryan],
                genres=[comedy, adventure]
            )
        ]

        # Add everything to the session
        db.add_all(movies)
        
        # Commit to the database
        db.commit()
        print("Database successfully bootstrapped with mock data!")

    except Exception as e:
        db.rollback()
        print(f"Error during bootstrap: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    run_seed()