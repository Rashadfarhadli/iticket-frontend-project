import React from 'react';
// Əgər FontAwesome istifadə edirsənsə:
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const SearchInput = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative w-full max-w-xl">
      {/* Axtarış İkonu */}
      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-gray-500">
        <FontAwesomeIcon icon={faMagnifyingGlass} className="w-4 h-4" />
        
        {/* VƏ YA SVG ilə (Heç bir ikon kitabxanası yoxdursa bunu istifadə et): */}
        {/* 
        <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg> 
        */}
      </div>

      {/* Input Sahəsi */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Tədbirləri, məkanları və artistləri axtarın"
        className="w-full py-2.5 pl-12 pr-6 text-sm text-black-700 bg-white border border-gray-200 rounded-full outline-none transition-all placeholder:text-black
         focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
      />
    </div>
  );
};

export default SearchInput;