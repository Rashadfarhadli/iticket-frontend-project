import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event, isPopular = false }) => {
  return (
    <Link 
      to={`/event/${event.id}`} 
      className="group cursor-pointer block w-full transition-transform duration-300 hover:-translate-y-1"
    >
      {/* 1. ŞƏKİL KONTEYNERİ */}
      <div className="relative w-full aspect-square sm:aspect-[4/5] overflow-hidden rounded-[20px] bg-gray-100">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Yaş Məhdudiyyəti Badge (Sağ yuxarıda) */}
        {event.ageLimit && (
          <span className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-md border border-white/10 z-10">
            {event.ageLimit}
          </span>
        )}

        {/* Qiymət Badge (Şəkildəki kimi sağ aşağı küncdə pill şəkilli) */}
        {event.price && (
          <div className="absolute bottom-3 right-3 bg-white text-black font-bold px-3 py-1 rounded-full text-xs shadow-md z-10">
            {event.price} ₼ -dan
          </div>
        )}

        {/* A) ƏGƏR POPULYAR TƏDBİRDİRSƏ: Mətnlər Şəkilin ÜSTÜNDƏ yerləşir */}
        {isPopular && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-3 left-4 right-16 text-white z-10">
              {event.date && (
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-300 mb-0.5">
                  {event.date}
                </p>
              )}
              <h3 className="text-sm font-bold leading-tight line-clamp-2">
                {event.title}
              </h3>
              {event.location && (
                <p className="text-[11px] text-gray-300 font-normal line-clamp-1 mt-0.5">
                  {event.location}
                </p>
              )}
            </div>
          </>
        )}
      </div>

      {/* B) ƏGƏR DİGƏR TƏDBİRDİRSƏ: Şəkildəki kimi mətnlər ŞƏKİLİN ALTINDA yerləşir */}
      {!isPopular && (
        <div className="mt-3 px-0.5 space-y-1">
          {/* Tarix */}
          {event.date && (
            <p className="text-[12px] font-bold text-gray-400 uppercase tracking-wide">
              {event.date}
            </p>
          )}

          {/* Başlıq */}
          <h3 className="text-[15px] font-extrabold text-[#111827] leading-snug tracking-tight line-clamp-2 group-hover:text-black">
            {event.title}
          </h3>

          {/* Məkan / Alt Mətn */}
          {(event.location || event.description) && (
            <p className="text-[13px] font-medium text-gray-400 line-clamp-1">
              {event.location || event.description}
            </p>
          )}
        </div>
      )}
    </Link>
  );
};

export default EventCard;