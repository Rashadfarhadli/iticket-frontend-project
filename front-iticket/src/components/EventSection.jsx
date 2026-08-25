import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "./EventCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

const EventSection = ({ events = [], categories = [] }) => {
  const navigate = useNavigate();
  const popularRef = useRef(null);
  // Digər kateqoriyaların müstəqil scroll olunması üçün ref obyekti
  const categoryRefs = useRef({});

  // Sağ-sol oxlar üçün vahid sürüşdürmə funksiyası
  const scroll = (ref, direction) => {
    if (ref?.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      ref.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!events.length) {
    return (
      <div className="py-16 text-center text-gray-400 text-sm">
        Axtarışa uyğun tədbir tapılmadı.
      </div>
    );
  }

  // 1. Populyar tədbirlər
  const popularEvents = events.filter((event) => event.isPopular);

  // 2. Konsert və "all" bölmələri istisna olunmaqla görünəcək kateqoriyalar
  const visibleCategories = categories.filter(
    (category) =>
      category.id !== "all" &&
      category.id !== "concert"
  );

  return (
    <div className="w-full space-y-14 my-6">

      {/* ================= POPULYAR TƏDBİRLƏR ================= */}
      {popularEvents.length > 0 && (
        <section className="w-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg sm:text-2xl lg:text-[26px] font-bold text-[#111827]">
              Populyar tədbirlər
            </h2>

            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scroll(popularRef, "left")}
                  aria-label="Əvvəlki"
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition text-gray-600 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
                </button>

                <button
                  type="button"
                  onClick={() => scroll(popularRef, "right")}
                  aria-label="Növbəti"
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition text-gray-600 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                </button>
              </div>

              <button 
                type="button" 
                onClick={() => navigate('/category/populyar')}
                className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition cursor-pointer"
              >
                <span>Hamısı</span>
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </button>
            </div>
          </div>

          {/* Slider Konteyneri: Mətni şəkilin üstündə olan kartlar */}
          <div
            ref={popularRef}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {popularEvents.map((event) => (
              <div
                key={event.id}
                className="w-[260px] max-w-[260px] flex-shrink-0"
              >
                <EventCard event={event} isPopular={true} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= DİGƏR KATEQORİYALAR ================= */}
      {visibleCategories.map((category) => {
        const categoryEvents = events.filter(
          (event) => event.categoryId === category.id
        );

        if (!categoryEvents.length) return null;

        // Hər kateqoriya üçün dinamik ref mənimsədilməsi
        if (!categoryRefs.current[category.id]) {
          categoryRefs.current[category.id] = React.createRef();
        }
        const currentRef = categoryRefs.current[category.id];

        return (
          <section key={category.id} className="w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg sm:text-2xl lg:text-[26px] font-bold text-[#111827]">
                {category.name}
              </h2>

              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => scroll(currentRef, "left")}
                    aria-label="Əvvəlki"
                    className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition text-gray-600 cursor-pointer"
                  >
                    <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scroll(currentRef, "right")}
                    aria-label="Növbəti"
                    className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition text-gray-600 cursor-pointer"
                  >
                    <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                  </button>
                </div>

                <button 
                  type="button" 
                  onClick={() => navigate(`/category/${category.name.toLowerCase()}`)}
                  className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition cursor-pointer"
                >
                  <span>Hamısı</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                </button>
              </div>
            </div>

            {/* Slider Konteyneri: Mətni şəkilin altında olan kartlar */}
            <div
              ref={currentRef}
              className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {categoryEvents.map((event) => (
                <div 
                  key={event.id}
                  className="w-[230px] max-w-[230px] flex-shrink-0"
                >
                  <EventCard event={event} isPopular={false} />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default EventSection;