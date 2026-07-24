import React from 'react';
import HeroSlider from './components/HeroSlider';
import SideBanner from './components/SideBanner';
import CalendarStrip from './components/CalendarStrip';
import FilterBar from './components/FilterBar';
import EventSection from './components/EventSection';

function App({ filterProps }) {
  const {
    loading,
    error,
    sortOrder, setSortOrder,
    selectedType, setSelectedType,
    selectedVenue, setSelectedVenue,
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    popularEvents,
    tourismEvents,
    filteredEvents
  } = filterProps;

  return (
    <main className="max-w-[1280px] mx-auto px-4 pt-2 pb-16 space-y-4">
      {/* Slayder və Baner (Yalnız ana səhifədə göstərilir) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 xl:col-span-9">
          <HeroSlider />
        </div>
        <div className="lg:col-span-4 xl:col-span-3">
          <SideBanner />
        </div>
      </div>

      <CalendarStrip />

      <FilterBar 
        sortOrder={sortOrder} 
        setSortOrder={setSortOrder} 
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedVenue={selectedVenue}
        setSelectedVenue={setSelectedVenue}
      />

      {loading ? (
        <div className="text-center py-10 font-semibold text-gray-500">Məlumatlar yüklənir...</div>
      ) : error ? (
        <div className="text-center py-10 font-semibold text-red-500">{error}</div>
      ) : (
        <>
          {/* Əgər axtarış edilibsə və ya kateqoriya seçilibsə, birbaşa filter olunmuş nəticələri göstər */}
          {(searchQuery || selectedCategory !== 'Bütün tədbirlər') ? (
            <EventSection 
              title={searchQuery ? `Axtarış nəticəsi: "${searchQuery}"` : selectedCategory} 
              events={filteredEvents} 
            />
          ) : (
            <>
              <EventSection title="Populyar tədbirlər" events={popularEvents} />
              <EventSection title="Turizm" events={tourismEvents} />
            </>
          )}
        </>
      )}
    </main>
  );
}

export default App;