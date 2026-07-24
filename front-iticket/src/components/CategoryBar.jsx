import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';

const categories = [
  { id: 'all', name: 'Bütün tədbirlər' },
  { id: 'concert', name: 'Konsert' },
  { id: 'theater', name: 'Tamaşa' },
  { id: 'kids', name: 'Uşaqlar' },
  { id: 'fest', name: 'Dream Fest 2026' },
  { id: 'sport', name: 'İdman' },
  { id: 'beach', name: 'Maize Beach' },
  { id: 'kahvesi', name: 'Hayal Kahvesi' },
  { id: 'gabala', name: 'GabalaFest' },
  { id: 'museum', name: 'Muzey' },
  { id: 'exhibition', name: 'Sərgilər' },
  { id: 'circus', name: 'Sirk' },
  { id: 'film', name: 'Film' },
  { id: 'tourism', name: 'Turizm' },
];

const CategoryBar = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="max-w-[1280px] mx-auto px-4 mt-1 mb-4">
      <div className="relative flex items-center">
        
        {/* Kateqoriyalar Siyahısı */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1 w-full pr-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition border cursor-pointer shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-gray-200 text-gray-900 border-gray-300 hover:bg-gray-300'
                  : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sağdakı İrəli Ox Düyməsi */}
        <button 
          aria-label="Sürüşdür"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:bg-gray-100 cursor-pointer transition z-10 shrink-0"
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
        </button>

      </div>
    </div>
  );
};

export default CategoryBar;