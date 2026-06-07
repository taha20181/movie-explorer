import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '../src/pages/Home';
import MovieDetail from '../src/pages/MovieDetail';
import Profile from '../src/pages/Profile';
import Navbar from '../src/components/Navbar';
import AddMovie from './pages/AddMovie';

import { FavoritesProvider } from './hooks/useFavorites';

function App() {
  return (
    <FavoritesProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add-movie" element={<AddMovie />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
              <Route path="/actor/:id" element={<Profile type="actor" />} />
              <Route path="/director/:id" element={<Profile type="director" />} />
            </Routes>
          </main>
        </div>
      </Router>
    </FavoritesProvider>
  );
}

export default App;