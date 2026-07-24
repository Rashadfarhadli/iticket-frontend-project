import React, { useRef } from 'react';
import { generateCalendarDays } from '../data/eventsData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const CalendarStrip = () => {
  const days = generateCalendarDays(60); // 60 günlük dinamik tarix
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.6; // Hər klikdə 60% məsafə qədər sürüşdürür
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative flex items-center mt-6 pt-4 border-t border-gray-100">
      {/* Sol Ox Düyməsi */}
      <button 
        onClick={() => scroll('left')}
        className="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition mr-2 bg-white z-10 shadow-sm"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="text-xs text-gray-600" />
      </button>

      {/* Sürüşdürülə bilən Tarixlər Zolağı */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar py-2 w-full"
      >
        {days.map((item, index) => (
          <div key={index} className="flex flex-col items-center min-w-[28px] cursor-pointer hover:opacity-75 transition">
            <span className={`text-[11px] font-medium ${item.isRed ? 'text-red-500' : 'text-gray-400'}`}>
              {item.day}
            </span>
            <span className={`text-xs font-semibold mt-1 ${item.isRed ? 'text-red-500' : 'text-gray-800'}`}>
              {item.date}
            </span>
          </div>
        ))}
      </div>

      {/* Sağ Ox Düyməsi */}
      <button 
        onClick={() => scroll('right')}
        className="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition ml-2 bg-white z-10 shadow-sm"
      >
        <FontAwesomeIcon icon={faChevronRight} className="text-xs text-gray-600" />
      </button>
    </div>
  );
};

export default CalendarStrip;