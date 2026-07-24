<div className="min-h-screen bg-white">
  {/* Header */}
  <Header />

  {/* CategoryBar */}
  <CategoryBar 
    selectedCategory={selectedCategory} 
    setSelectedCategory={setSelectedCategory} 
  />

  {/* Banner və digər məzmunlar */}
  <main className="max-w-[1280px] mx-auto px-4 pt-1 pb-12 space-y-4">
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
      <div className="lg:col-span-3">
        <HeroSlider />
      </div>
      <div className="lg:col-span-1 hidden lg:block">
        <GiftBanner />
      </div>
    </div>
    
    <DateFilter />
    <FilterBar />
    <EventSection title="Populyar tədbirlər" events={popularEvents} />
  </main>
</div>