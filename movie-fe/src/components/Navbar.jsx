import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold hover:text-gray-300 transition">
          <Film size={28} />
          MovieExplorer
        </Link>
        
        <div className="flex gap-6 font-medium">
          <Link to="/add-movie" className="hover:text-blue-400 transition">Add Movie</Link>
        </div>
      </div>
    </nav>
  );
}