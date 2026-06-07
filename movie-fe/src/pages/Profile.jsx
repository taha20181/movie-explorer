import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Heart, Star, User } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const API_URL = import.meta.env.VITE_BACKEND_URL;

function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function Profile(type) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(`${API_URL}/profile/${id}?profile_type=${type.type}`);
        setMovie(response.data);
      } catch (err) {
        setError('Failed to load movie details. The movie might not exist.');
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return <div className="text-center py-10 text-xl font-medium">Loading details...</div>;
  if (error) return <div className="text-center text-red-500 py-10 text-xl">{error}</div>;
  if (!movie) return null;

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden mt-6">

      <div className="bg-gray-900 text-white p-8 sm:p-12">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3">{movie.name}</h1>
            <div className="flex items-center gap-4 text-xl font-medium text-gray-300">
              <span>{toTitleCase(type.type)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 sm:p-10">
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Movies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {movie.movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}