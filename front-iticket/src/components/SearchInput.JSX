import React from 'react';
// Əgər FontAwesome istifadə edirsənsə:
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const SearchInput = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative w-full max-w-xl">
     
      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-gray-500">
        <FontAwesomeIcon icon={faMagnifyingGlass} className="w-4 h-4" />
        
       
      </div>

     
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