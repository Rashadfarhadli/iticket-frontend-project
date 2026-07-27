import { useState, useEffect, useMemo } from "react";
import axios from "axios";

// Qiymət mətnini ("60 ₼-dən", "Free") rəqəmə çevirən funksiya
const parsePrice = (priceStr) => {
  if (!priceStr || String(priceStr).toLowerCase() === "free") return 0;

  const numericPrice = String(priceStr).replace(/[^0-9]/g, "");

  return numericPrice ? parseInt(numericPrice, 10) : 0;
};

export const useEventFilter = () => {
  // Data
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter State-ləri
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedVenue, setSelectedVenue] = useState("all");

  // Data Fetch
 useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);

      const eventsRes = await axios.get("http://localhost:5000/events");
      console.log("Events API:", eventsRes.data);

      const categoriesRes = await axios.get("http://localhost:5000/categories");
      console.log("Categories API:", categoriesRes.data);

      setEvents(eventsRes.data);
      setCategories(categoriesRes.data);
    } catch (err) {
      console.error("Axios Error:", err);
      setError("Məlumatları yükləmək mümkün olmadı.");
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

useEffect(() => {
  console.log("Events State:", events);
}, [events]);

useEffect(() => {
  console.log("Categories State:", categories);
}, [categories]);

  // Filter
  const filteredEvents = useMemo(() => {
    let result = events.filter((event) => {
      const matchesCategory =
        selectedCategory === "all" ||
        event.categoryId === selectedCategory;

      const matchesSearch =
        event.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType =
        selectedType === "all" ||
        event.categoryId === selectedType;

      const matchesVenue =
        selectedVenue === "all" ||
        event.location === selectedVenue;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesType &&
        matchesVenue
      );
    });

    if (sortOrder === "asc") {
      result.sort(
        (a, b) => parsePrice(a.price) - parsePrice(b.price)
      );
    }

    if (sortOrder === "desc") {
      result.sort(
        (a, b) => parsePrice(b.price) - parsePrice(a.price)
      );
    }

    return result;
  }, [
    events,
    selectedCategory,
    searchQuery,
    sortOrder,
    selectedType,
    selectedVenue,
  ]);

  return {
    loading,
    error,

    events,
    categories,

    selectedCategory,
    setSelectedCategory,

    searchQuery,
    setSearchQuery,

    sortOrder,
    setSortOrder,

    selectedType,
    setSelectedType,

    selectedVenue,
    setSelectedVenue,

    filteredEvents,
  };
};