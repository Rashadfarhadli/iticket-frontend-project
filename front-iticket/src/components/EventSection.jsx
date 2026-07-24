import React from 'react';
import EventCard from './EventCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const EventSection = ({ title, events }) => {
  return (
    <section className="my-8">
      {/* Başlıq və Sağ Kontrollar */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{title}</h2>

        <div className="flex items-center gap-3">
          {/* Slider Oxları */}
          <div className="flex items-center gap-1.5">
            <button className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition">
              <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
            </button>
            <button className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition">
              <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
            </button>
          </div>

          {/* Hamısı Keçid Linki */}
          <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-black transition ml-2">
            <span>Hamısı</span>
            <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
          </button>
        </div>
      </div>

      {/* Məhsul Grid-i */}
      {events.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-gray-400 text-sm">
          Axtarışa uyğun tədbir tapılmadı.
        </div>
      )}
    </section>
  );
};

export default EventSection;