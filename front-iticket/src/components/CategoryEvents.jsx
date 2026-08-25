import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import EventCard from "./EventCard"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
  import CalendarStrip from './CalendarStrip';
  import FilterBar from './FilterBar';
  import AppBanner from './AppBanner';
  import Footer from './Footer';
const CategoryEvents = ({ events = [] }) => {
  const { categoryName } = useParams(); 
  const navigate = useNavigate();

 
  const categoryDictionary = {
    all: ["bütün tədbirlər", "butun tedbirler", "all"],
    concert: ["konsert", "konzert"],
    show: ["şou", "sou"],
    kids: ["uşaqlar", "usaqlar", "uşaq"],
    tourism: ["turizm", "tourism", "tur"],
  };

  const filteredEvents = events.filter((event) => {
    if (!categoryName) return false;
    
    const currentUrlParam = decodeURIComponent(categoryName).toLowerCase().trim();

   
    if (categoryDictionary.all.includes(currentUrlParam)) {
      return true;
    }

  
    if (currentUrlParam === "populyar" || currentUrlParam === "popular") {
      return event.isPopular === true;
    }

    
    const eventCategory = (event.category || event.categoryId || event.categoryName || "").toLowerCase().trim();

    
    if (eventCategory === currentUrlParam) {
      return true;
    }

   
    for (const [id, synonyms] of Object.entries(categoryDictionary)) {
     
      if (id === currentUrlParam || synonyms.includes(currentUrlParam)) {
        
        if (eventCategory === id || synonyms.includes(eventCategory)) {
          return true;
        }
      }
    }

    return false;
  });

  
  const getHeaderTitle = () => {
    if (!categoryName) return "Tədbirlər";
    const lower = decodeURIComponent(categoryName).toLowerCase().trim();
    
    if (lower === "populyar" || lower === "popular") return "Populyar tədbirlər";
    if (categoryDictionary.all.includes(lower)) return "Bütün tədbirlər";
    if (categoryDictionary.concert.includes(lower)) return "Konsert";
    if (categoryDictionary.show.includes(lower)) return "Şou";
    if (categoryDictionary.kids.includes(lower)) return "Uşaqlar";
    if (categoryDictionary.tourism.includes(lower)) return "Turizm";

    return categoryName;
  };  

  return (
    <main className="max-w-[1280px] mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center gap-4">
     
        <h1 className="text-3xl font-extrabold text-gray-900 capitalize">
          {getHeaderTitle()}
        </h1>
      </div>
                
                <CalendarStrip />
                <FilterBar />


      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 text-gray-400 text-lg">
          Bu kateqoriyaya uyğun heç bir tədbir tapılmadı.
        </div>
      )}

      <AppBanner />
      <Footer />
    </main>
  );
};

export default CategoryEvents;