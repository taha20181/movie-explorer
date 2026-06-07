# 🎬 Movie Explorer Platform

A full-stack web application that allows film enthusiasts to explore movies, actors, directors, and genres. This project features a robust API with server-side filtering , a responsive modern UI, and a local-storage-based "Favorites" system.

## ✨ Features
* **Browse & Filter:** Explore a comprehensive list of movies and filter them by genre, director, release year, or actor. (Filtering logic is strictly handled by the backend ).
* **Deep-Dive Details:** View dedicated pages for individual movies, complete with cast, crew, ratings, and reviews.
* **Cast & Crew Profiles:** Click on any actor or director to view their dedicated profile and a list of associated films.
* **Watch Later (Favorites):** Save movies to your local favorites list without needing to create an account.
* **On-the-Fly Creation:** Add new movies with a smart form that supports creating new actors, directors, and genres directly from the dropdowns.

## 🛠️ Tech Stack
**Frontend:**
* React.js (Bootstrapped with Vite)
* Tailwind CSS 
* Axios & Lucide React

**Backend:**
* Python 3.11+
* FastAPI
* SQLite + SQLAlchemy (ORM)
* Pydantic (Data Validation)

---

## 🐳 Quick Start (Docker)
The easiest way to evaluate this project is via Docker. Both the frontend and backend are containerized and orchestrated via `docker-compose`.

**Prerequisites:** Ensure [Docker Desktop](https://www.docker.com/products/docker-desktop/) is installed and running.

1. Clone the repository:
   ```bash
   git clone https://github.com/taha20181/movie-explorer.git
   cd movie-explorer
   ```
2. Build and spin up the containers:
    ```bash
    docker-compose up --build
    ```

3. Access the application:

* Frontend Application: `http://localhost:5173`
* Backend API Docs (Swagger UI): `http://localhost:8000/docs`