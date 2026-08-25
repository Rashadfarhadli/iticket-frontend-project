import React from "react";
import HeroSlider from "./components/HeroSlider";
import SideBanner from "./components/SideBanner";
import CalendarStrip from "./components/CalendarStrip";
import FilterBar from "./components/FilterBar";
import EventSection from "./components/EventSection";
import AppBanner from "./components/AppBanner";
import Footer from "./components/Footer";

// App = Ana səhifə məzmunu (Header artıq Layout-da render olunur)
export default function App({ filterProps }) {
  const {
    loading,
    error,
    categories,
    sortOrder,
    setSortOrder,
    selectedType,
    setSelectedType,
    selectedVenue,
    setSelectedVenue,
    filteredEvents,
  } = filterProps;

  return (
    <main className="max-w-[1280px] mx-auto px-4 pt-2 pb-16 space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 xl:col-span-9">
          <HeroSlider />
        </div>
        <div className="lg:col-span-4 xl:col-span-3 hidden lg:block">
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
        <div className="text-center py-10 font-semibold text-gray-500">
          Məlumatlar yüklənir...
        </div>
      ) : error ? (
        <div className="text-center py-10 font-semibold text-red-500">
          {error}
        </div>
      ) : (
        <EventSection
          events={filteredEvents}
          categories={categories}
        />
      )}

      <AppBanner />
      <Footer />
    </main>
  );
}
