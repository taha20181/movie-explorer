import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';

const API_URL = import.meta.env.VITE_BACKEND_URL;

console.log({API_URL});

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter States
  const [genre, setGenre] = useState('');
  const [director, setDirector] = useState('');
  const [actor, setActor] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (genre) params.append('genre', genre);
        if (director) params.append('director', director);
        if (actor) params.append('actor', actor);
        if (year) params.append('year', year);

        const response = await axios.get(`${API_URL}/movies?${params.toString()}`);
        setMovies(response.data);
      } catch (err) {
        setError('Failed to fetch movies. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchMovies();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
    
  }, [genre, director, actor, year]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Explore Movies</h1>
      
      <div className="flex gap-4 mb-8 p-4 bg-white shadow rounded-lg">
        <input 
          type="text" 
          placeholder="Filter by Genre..." 
          className="border p-2 rounded w-full"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Filter by Director..." 
          className="border p-2 rounded w-full"
          value={director}
          onChange={(e) => setDirector(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Filter by Actor..." 
          className="border p-2 rounded w-full"
          value={actor}
          onChange={(e) => setActor(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Release Year..." 
          className="border p-2 rounded w-full"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>

      {loading && <p className="text-center text-gray-500">Loading movies...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && !error && movies.length === 0 && (
        <p className="text-center text-gray-500">No movies found matching your filters.</p>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}