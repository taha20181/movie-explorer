import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useFavorites } from '../hooks/useFavorites';
import { Heart, Star, User } from 'lucide-react';

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(`${API_URL}/movies/${id}`);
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

  const isFavorite = favorites.includes(movie.id);
  const posterUrl = movie.thumbnail || `https://via.placeholder.com/500x750/111827/FFFFFF?text=${encodeURIComponent(movie.title)}`;

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden mt-6">
      
      <div className="bg-gray-900 text-white p-8 sm:p-12 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center blur-xl"
          style={{ backgroundImage: `url(${posterUrl})` }}
        ></div>

        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-end">
          
          <img 
            src={posterUrl} 
            alt={`${movie.title} poster`} 
            className="w-48 md:w-64 rounded-lg shadow-2xl border-4 border-gray-800 shrink-0"
          />

          <div className="flex-grow">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-3">{movie.title}</h1>
                
                {/* Release Year & Rating Row */}
                <div className="flex items-center gap-4 text-xl font-medium text-gray-300">
                  <span>{movie.release_year}</span>
                </div>
                
                {/* Rating Badge */}
                <div className="flex items-center gap-2 py-2 rounded-md text-white">
                <Star className="text-yellow-400" fill="currentColor" size={20} />
                <span className="font-bold">{movie.rating ? `${movie.rating} / 10` : 'N/A'}</span>
                </div>

              </div>
              
              <button 
                onClick={() => toggleFavorite(movie.id)}
                className="bg-gray-800 p-3 sm:p-4 rounded-full hover:bg-gray-700 transition text-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 shrink-0 shadow-lg"
                aria-label="Toggle Favorite"
              >
                <Heart fill={isFavorite ? "currentColor" : "none"} size={32} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 sm:p-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div className="md:col-span-2 space-y-8">
            <section>
              <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Overview</h3>
              <div className="">
                {movie.overview}
              </div>
            </section>
            
            <section>
              <h3 className="text-2xl font-semibold mb-4 border-b pb-2">Cast</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {movie.actors.map(actor => (
                  <Link 
                    key={actor.id}
                    to={`/actor/${actor.id}`}
                    className="flex items-center gap-3 p-3 bg-white border shadow-sm rounded-lg hover:shadow-md hover:border-blue-300 transition"
                  >
                    <div className="bg-gray-200 p-2 rounded-full shrink-0">
                      <User size={20} className="text-gray-600" />
                    </div>
                    <span className="font-medium text-gray-900 truncate">{actor.name}</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
            <section>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Director</h3>
              <Link 
                to={`/director/${movie.director.id}`}
                className="flex items-center gap-3 p-3 bg-white border shadow-sm rounded-lg hover:shadow-md hover:border-blue-300 transition"
              >
                <div className="bg-gray-200 p-2 rounded-full">
                  <User size={20} className="text-gray-600" />
                </div>
                <span className="font-medium text-gray-900">{movie.director.name}</span>
              </Link>
            </section>

            <section>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Genre</h3>
              <div className="flex flex-wrap gap-3">
                {movie.genres.map(g => (
                  <span key={g.id} className="bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-sm font-medium">
                    {g.name}
                  </span>
                ))}
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
}