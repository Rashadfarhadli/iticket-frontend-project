import React from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import SideBanner from './components/SideBanner';
import CategoryBar from './components/CategoryBar';
import CalendarStrip from './components/CalendarStrip';
import FilterBar from './components/FilterBar';
import EventSection from './components/EventSection';

// Məlumat bazası
import dbData from './db.json';
// Custom Hook
import { useEventFilter } from './hooks/useEventFilter';

function App() {
  // Bütün filtrləmə, axtarış və sıralama məntiqi Hook-dan çağırılır
  const {
    selectedCategory, setSelectedCategory,
    searchQuery, setSearchQuery,
    sortOrder, setSortOrder,
    selectedType, setSelectedType,
    selectedVenue, setSelectedVenue,
    popularEvents,
    tourismEvents
  } = useEventFilter(dbData.events);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header (Axtarış) */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
      />

      {/* Kateqoriya Barı */}
      <CategoryBar 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
      />

      {/* Əsas Kontent */}
      <main className="max-w-[1280px] mx-auto px-4 pt-2 pb-16 space-y-4">
        
        {/* Slayder və Sağ Baner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 xl:col-span-9">
            <HeroSlider />
          </div>
          <div className="lg:col-span-4 xl:col-span-3">
            <SideBanner />
          </div>
        </div>

        {/* Təqvim Zolağı */}
        <CalendarStrip />

        {/* FilterBar (Bütün Filtrlər aktivdir) */}
        <FilterBar 
          sortOrder={sortOrder} 
          setSortOrder={setSortOrder} 
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedVenue={selectedVenue}
          setSelectedVenue={setSelectedVenue}
        />

        {/* Tədbir Bölmələri */}
        <EventSection title="Populyar tədbirlər" events={popularEvents} />
        <EventSection title="Turizm" events={tourismEvents} />

      </main>
    </div>
  );
}

export default App;