import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { Heart, Star } from 'lucide-react';

export default function MovieCard({ movie }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(movie.id);

  const posterUrl = movie.thumbnail

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition flex h-full group">
      
      <div className="relative w-32 sm:w36 shrink-0 bg-gray-200 overflow-hidden">
        <img 
          src={posterUrl} 
          alt={`${movie.title} poster`} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button 
          onClick={(e) => {
            e.preventDefault(); 
            toggleFavorite(movie.id);
          }} 
          className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-full text-red-500 hover:scale-110 transition-transform shadow-sm"
          aria-label="Toggle Favorite"
        >
          <Heart fill={isFavorite ? "currentColor" : "none"} size={16} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        
        <h2 className="text-lg font-bold line-clamp-2 mb-2 leading-tight">{movie.title}</h2>
        
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-0.5 rounded-md">
            {movie.release_year}
          </span>
          <div className="flex items-center gap-1 text-xs font-bold text-gray-900 bg-yellow-50 px-2 py-0.5 rounded-md border border-yellow-100">
            <Star className="text-yellow-500" fill="currentColor" size={12} />
            {movie.rating ? `${movie.rating}` : 'N/A'}
          </div>
        </div>

        <p className="text-xs text-gray-600 mb-3 line-clamp-1">
          <span className="font-semibold text-gray-900">Director:</span> {movie.director.name}
        </p>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          {movie.genres.slice(0, 2).map(genre => (
             <span key={genre.id} className="bg-blue-50 border border-blue-100 text-blue-700 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full">
               {genre.name}
             </span>
          ))}
          {movie.genres.length > 2 && (
             <span className="text-gray-400 text-xs font-medium px-1">+{movie.genres.length - 2}</span>
          )}
        </div>
        
        {/* Action Button (Smaller and pushed to bottom) */}
        <div className="mt-auto">
          <Link 
            to={`/movie/${movie.id}`}
            className="block text-center bg-gray-50 text-gray-900 border border-gray-200 py-1.5 text-sm rounded-lg font-medium hover:bg-gray-900 hover:text-white transition shadow-sm"
          >
            Details
          </Link>
        </div>

      </div>
    </div>
  );
}