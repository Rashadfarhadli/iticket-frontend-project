import React from 'react';

const FilterBar = ({ 
  sortOrder, setSortOrder, 
  selectedType, setSelectedType,
  selectedVenue, setSelectedVenue
}) => {
  return (
    <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-2 my-2">
      
      {/* Sol Sıralama Düyməsi */}
      <button 
        onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : (prev === 'desc' ? 'all' : 'asc'))}
        className="flex items-center justify-center w-9 h-9 rounded-full border border-gray-200/80 bg-white hover:bg-gray-50 transition shrink-0 cursor-pointer"
        title="Sıralama (Ucuzdan Bahaya / Bahadan Ucuza)"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth="1.8" 
          stroke="currentColor" 
          className="w-3.5 h-3.5 text-gray-800"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5-3L16.5 21m0 0L12 16.5m4.5 4.5V7.5" 
          />
        </svg>
      </button>

      {/* 1. Tədbir növü */}
      <FilterSelect 
        label="Tədbir növü" 
        value={selectedType} 
        onChange={(e) => setSelectedType(e.target.value)}
      >
        <option value="all">Tədbir növü (Bütün)</option>
        <option value="concert">Konsert</option>
        <option value="show">Şou</option>
        <option value="kids">Uşaqlar</option>
        <option value="tourism">Turizm</option>
      </FilterSelect>

      {/* 2. Qiymət Çeşidləməsi */}
      <FilterSelect 
        label="Qiymət" 
        value={sortOrder} 
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="all">Qiymət (Hamısı)</option>
        <option value="asc">Əvvəlcə ucuzlar</option>
        <option value="desc">Əvvəlcə baha olanlar</option>
      </FilterSelect>

      {/* 3. Məkan Filteri (Sizin JSON-dakı məkana tam uyğundur) */}
      <FilterSelect 
        label="Məkan" 
        value={selectedVenue} 
        onChange={(e) => setSelectedVenue(e.target.value)}
      >
        <option value="all">Məkan (Bütün)</option>
        <option value="Baku Crystal Hall">Baku Crystal Hall</option>
        <option value="Circus Sea Breeze">Circus Sea Breeze</option>
        <option value="Baku Gallery">Baku Gallery</option>
        <option value="Kapellhaus">Kapellhaus</option>
        <option value="Qobustan">Qobustan</option>
      </FilterSelect>

    </div>
  );
};

// Filter Komponenti (Bold mətn + Pointer)
const FilterSelect = ({ label, children, value, onChange }) => {
  return (
    <div className="relative shrink-0 flex items-center justify-center px-4 py-2 border border-gray-200/90 rounded-full bg-white hover:border-gray-300 transition cursor-pointer">
      <div className="flex items-center gap-2.5 text-[13px] font-semibold text-gray-800 pointer-events-none select-none">
        <span>{label}</span>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth="2" 
          stroke="currentColor" 
          className="w-3 h-3 text-gray-700"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>

      <select 
        value={value} 
        onChange={onChange}
        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
      >
        {children}
      </select>
    </div>
  );
};

export default FilterBar;