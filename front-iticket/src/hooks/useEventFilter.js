import { useState, useMemo } from 'react';

// Qiymət mətnini ("60 ₼-dən", "Free") rəqəmə çevirən funksiya
const parsePrice = (priceStr) => {
  if (!priceStr || priceStr.toLowerCase() === 'free') return 0;
  const numericPrice = priceStr.replace(/[^0-9]/g, '');
  return numericPrice ? parseInt(numericPrice, 10) : 0;
};

export const useEventFilter = (events = []) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedVenue, setSelectedVenue] = useState('all');

  // Filtrləmə və sıralama hesablama məntiqi
  const filteredEvents = useMemo(() => {
    let result = events.filter((event) => {
      const matchesCategory = selectedCategory === 'all' || event.categoryId === selectedCategory;
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            event.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || event.categoryId === selectedType;
      const matchesVenue = selectedVenue === 'all' || event.location === selectedVenue;

      return matchesCategory && matchesSearch && matchesType && matchesVenue;
    });

    if (sortOrder === 'asc') {
      result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }

    return result;
  }, [events, selectedCategory, searchQuery, sortOrder, selectedType, selectedVenue]);

  // Section-lar üzrə ayırma
  const popularEvents = useMemo(() => filteredEvents.filter(e => e.isPopular), [filteredEvents]);
  const tourismEvents = useMemo(() => filteredEvents.filter(e => e.categoryId === 'tourism'), [filteredEvents]);

  return {
    // State-lər və Setter-lər
    selectedCategory, setSelectedCategory,
    searchQuery, setSearchQuery,
    sortOrder, setSortOrder,
    selectedType, setSelectedType,
    selectedVenue, setSelectedVenue,
    // Süzülmüş data-lar
    filteredEvents,
    popularEvents,
    tourismEvents
  };
};