import { useState, useRef, useEffect } from 'react';
import { Check, Plus, X } from 'lucide-react';

export default function CreatableSelect({ 
  options, 
  selectedIds, 
  onChange, 
  onCreate, 
  placeholder, 
  isMulti = false 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => 
    opt.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exactMatchExists = options.some(
    opt => opt.name.toLowerCase() === searchTerm.toLowerCase().trim()
  );

  const handleSelect = (id) => {
    if (isMulti) {
      const newSelection = selectedIds.includes(id)
        ? selectedIds.filter(selectedId => selectedId !== id)
        : [...selectedIds, id];
      onChange(newSelection);
    } else {
      onChange(id);
      setIsOpen(false);
    }
    setSearchTerm('');
  };

  const handleCreate = async () => {
    if (!searchTerm.trim()) return;
    setIsCreating(true);
    await onCreate(searchTerm.trim());
    setIsCreating(false);
    setSearchTerm('');
    if (!isMulti) setIsOpen(false);
  };

  // Get display text for the input box
  const selectedItems = options.filter(opt => 
    isMulti ? selectedIds.includes(opt.id) : selectedIds === opt.id
  );

  return (
    <div ref={wrapperRef} className="relative w-full">
      
      <div 
        onClick={() => setIsOpen(true)}
        className="min-h-[42px] w-full border border-gray-300 rounded-md p-2 bg-white flex flex-wrap gap-2 items-center cursor-text focus-within:ring-2 focus-within:ring-blue-500"
      >
        {isMulti ? (
          selectedItems.map(item => (
            <span key={item.id} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-md flex items-center gap-1">
              {item.name}
              <button 
                onClick={(e) => { e.stopPropagation(); handleSelect(item.id); }}
                className="hover:text-blue-900"
              >
                <X size={14} />
              </button>
            </span>
          ))
        ) : (
          selectedItems.length > 0 && <span className="text-gray-900">{selectedItems[0].name}</span>
        )}

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
          placeholder={selectedItems.length === 0 ? placeholder : ''}
          className="flex-grow outline-none bg-transparent min-w-[120px] text-sm"
        />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {filteredOptions.length > 0 ? (
            filteredOptions.map(option => {
              const isSelected = isMulti ? selectedIds.includes(option.id) : selectedIds === option.id;
              return (
                <div
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  className={`px-4 py-2 cursor-pointer hover:bg-gray-50 flex items-center justify-between ${isSelected ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'}`}
                >
                  {option.name}
                  {isSelected && <Check size={16} />}
                </div>
              );
            })
          ) : (
            <div className="px-4 py-3 text-sm text-gray-500">No matching items found.</div>
          )}

          {searchTerm.trim() && !exactMatchExists && (
            <button
              type="button"
              onClick={handleCreate}
              disabled={isCreating}
              className="w-full text-left px-4 py-3 border-t border-gray-100 text-blue-600 hover:bg-blue-50 flex items-center gap-2 font-medium transition"
            >
              {isCreating ? (
                <span className="animate-pulse">Creating...</span>
              ) : (
                <>
                  <Plus size={16} /> Create "{searchTerm.trim()}"
                </>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}