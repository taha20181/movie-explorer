import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CreatableSelect from '../components/CreateTableSelect';

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function AddMovie() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [directors, setDirectors] = useState([]);
  const [actors, setActors] = useState([]);
  const [genres, setGenres] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    release_year: '',
    rating: '',
    overview: '',
    thumbnail: '',
    director_id: '',
    genre_ids: [],
    actor_ids: []
  });

  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [dirRes, actRes, genRes] = await Promise.all([
          axios.get(`${API_URL}/directors`),
          axios.get(`${API_URL}/actors`),
          axios.get(`${API_URL}/genres`)
        ]);
        setDirectors(dirRes.data);
        setActors(actRes.data);
        setGenres(genRes.data);
      } catch (err) {
        setError('Failed to load form data. Please ensure the backend is running.');
      }
    };
    fetchDropdownData();
  }, []);

  const handleChange = (e) => {
    console.log("fkwenfw")
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMultiSelect = (e) => {
    const { name, options } = e.target;
    const selectedValues = Array.from(options)
      .filter(option => option.selected)
      .map(option => parseInt(option.value));
    
    setFormData(prev => ({ ...prev, [name]: selectedValues }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        ...formData,
        release_year: parseInt(formData.release_year),
        rating: formData.rating ? parseFloat(formData.rating) : null,
        director_id: parseInt(formData.director_id)
      };

      const response = await axios.post(`${API_URL}/movies`, payload);
      navigate(`/movie/${response.data.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create movie.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDirector = async (name) => {
    try {
      const res = await axios.post(`${API_URL}/directors`, { name });
      setDirectors(prev => [...prev, res.data]);
      setFormData(prev => ({ ...prev, director_id: res.data.id }));
    } catch (err) {
      console.error("Failed to create director");
    }
  };

  const handleCreateGenre = async (name) => {
    try {
      const res = await axios.post(`${API_URL}/genres`, { name });
      setGenres(prev => [...prev, res.data]);
      setFormData(prev => ({ ...prev, genre_ids: [...prev.genre_ids, res.data.id] }));
    } catch (err) {
      console.error("Failed to create genre");
    }
  };

  const handleCreateActor = async (name) => {
    try {
      const res = await axios.post(`${API_URL}/actors`, { name });
      setActors(prev => [...prev, res.data]);
      setFormData(prev => ({ ...prev, actor_ids: [...prev.actor_ids, res.data.id] }));
    } catch (err) {
      console.error("Failed to create actor");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md mt-6">
      <h1 className="text-3xl font-bold mb-6">Add a New Movie</h1>
      
      {error && <div className="bg-red-50 text-red-600 p-4 rounded-md mb-6 border border-red-200">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input 
              required type="text" name="title" value={formData.title} onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Interstellar"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Release Year *</label>
            <input 
              required type="number" name="release_year" value={formData.release_year} onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. 2014"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating (0-10)</label>
            <input 
              type="number" step="0.1" min="0" max="10" name="rating" value={formData.rating} onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. 8.6"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Poster Image URL</label>
            <input 
              type="url" name="thumbnail" value={formData.thumbnail} onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Director *</label>
          <CreatableSelect 
            options={directors}
            selectedIds={formData.director_id}
            onChange={(id) => setFormData(prev => ({ ...prev, director_id: id }))}
            onCreate={handleCreateDirector}
            placeholder="Search or type to add a new director..."
            isMulti={false}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Genres *</label>
            <CreatableSelect 
              options={genres}
              selectedIds={formData.genre_ids}
              onChange={(ids) => setFormData(prev => ({ ...prev, genre_ids: ids }))}
              onCreate={handleCreateGenre}
              placeholder="Add genres..."
              isMulti={true}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cast *</label>
            <CreatableSelect 
              options={actors}
              selectedIds={formData.actor_ids}
              onChange={(ids) => setFormData(prev => ({ ...prev, actor_ids: ids }))}
              onCreate={handleCreateActor}
              placeholder="Search or type to add actors..."
              isMulti={true}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Overview</label>
          <textarea 
            name="overview" value={formData.overview} onChange={handleChange} rows="3"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Write a brief overview..."
          />
        </div>

        <button 
          type="submit" disabled={loading}
          className="w-full bg-gray-900 text-white font-bold py-3 rounded-md hover:bg-gray-800 transition disabled:bg-gray-400"
        >
          {loading ? 'Adding Movie...' : 'Submit Movie'}
        </button>

      </form>
    </div>
  );
}