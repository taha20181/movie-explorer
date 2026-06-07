from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_movies():
    response = client.get("/movies")
    assert response.status_code == 200
    # The seeded "Inception" movie should be present
    data = response.json()
    assert len(data) >= 1
    assert data[0]["title"] == "Inception"

def test_filter_movies_by_year():
    response = client.get("/movies?year=2010")
    assert response.status_code == 200
    assert response.json()[0]["title"] == "Inception"

def test_get_nonexistent_movie():
    response = client.get("/movies/9999")
    assert response.status_code == 404