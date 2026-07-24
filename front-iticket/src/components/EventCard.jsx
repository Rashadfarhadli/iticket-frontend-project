import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  return (
    <Link 
      to={`/event/${event.id}`} 
      className="relative group cursor-pointer overflow-hidden rounded-2xl h-[320px] w-full bg-gray-100 transition-transform duration-300 hover:-translate-y-1 block"
    >
      {/* Şəkil */}
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Tünd gradient kölgə */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Yaş Badge (Əgər varsa) */}
      {event.ageLimit && (
        <span className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-md border border-white/20 z-10">
          {event.ageLimit}
        </span>
      )}

      {/* Məzmun (Tarix, Ad, Məkan) */}
      <div className="absolute bottom-4 left-4 right-28 text-white z-10">
        {event.date && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-300 mb-1">
            {event.date}
          </p>
        )}
        <h3 className="text-base font-bold leading-tight mb-1 line-clamp-2">
          {event.title}
        </h3>
        {event.location && (
          <p className="text-xs text-gray-300 font-normal line-clamp-1">
            {event.location}
          </p>
        )}
      </div>

      {/* Qiymət Badge (Şəkildəki kimi aşağı sağda) */}
      {event.price && (
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-black font-semibold px-3 py-1 rounded-full text-xs shadow-md z-10">
          {event.price}
        </div>
      )}
    </Link>
  );
};

export default EventCard;