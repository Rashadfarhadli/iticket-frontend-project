import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

// Qiymət mətnini ("60 ₼-dən", "Free") rəqəmə çevirən funksiya
const parsePrice = (priceStr) => {
  if (!priceStr || String(priceStr).toLowerCase() === 'free') return 0;
  const numericPrice = String(priceStr).replace(/[^0-9]/g, '');
  return numericPrice ? parseInt(numericPrice, 10) : 0;
};

export const useEventFilter = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter State-ləri
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedVenue, setSelectedVenue] = useState('all');

  // AXIOS İLƏ DATANIN ÇƏKİLMƏSİ (FETCH)
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/events');
        setEvents(response.data);
      } catch (err) {
        console.error('Data çəkilərkən xəta baş verdi:', err);
        setError('Məlumatları yükləmək mümkün olmadı.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // FILTRLƏMƏ VƏ SIHRALAMA MƏNTİQİ
  const filteredEvents = useMemo(() => {
    let result = events.filter((event) => {
      const matchesCategory = selectedCategory === 'all' || event.categoryId === selectedCategory;
      const matchesSearch = event.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            event.location?.toLowerCase().includes(searchQuery.toLowerCase());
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
    loading,
    error,
    selectedCategory, setSelectedCategory,
    searchQuery, setSearchQuery,
    sortOrder, setSortOrder,
    selectedType, setSelectedType,
    selectedVenue, setSelectedVenue,
    filteredEvents,
    popularEvents,
    tourismEvents
  };
};