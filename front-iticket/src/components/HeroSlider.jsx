import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const HeroSlider = () => {
  const [slides, setSlides] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // db.json-dan heroSlider məlumatlarını çəkirik
  useEffect(() => {
    fetch('http://localhost:5000/heroSlider') // json-server ünvanı
      .then((res) => res.json())
      .then((data) => setSlides(data))
      .catch((err) => console.error("Slider yüklənmə xətası:", err));
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Məlumat hələ yüklənməyibsə səhifənin çökrməsinin qarşısını alırıq
  if (!slides || slides.length === 0) {
    return <div className="w-full h-[470px] bg-neutral-900 rounded-2xl animate-pulse" />;
  }

  const current = slides[currentIndex];

  return (
    <div className="relative group w-full h-[470px]">
      
      {/* Konteynerə 'bg-neutral-900' veririk ki, video geciksə belə ağ yox, tünd görünsün */}
      <div className="relative w-full h-full rounded-2xl overflow-hidden bg-neutral-900">
        
        {/* Video / Şəkil (db.json-dakı 'type' və ya 'video' dəyərinə görə yoxlayırıq) */}
        {current.type === 'video' || current.video ? (
          <video
            key={`video-${currentIndex}`}
            src={current.url || current.video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-all duration-700 animate-fadeIn"
          />
        ) : (
          <img
            key={`img-${currentIndex}`}
            src={current.url || current.image}
            alt={current.title}
            className="w-full h-full object-cover transition-all duration-700 animate-fadeIn"
          />
        )}

        {/* TÜNDLƏŞDİRMƏ LAYER-İ */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30 pointer-events-none" />

        {/* Content Info */}
        <div 
          key={`text-${currentIndex}`}
          className="absolute bottom-8 left-8 right-36 text-white z-10 animate-slideUp pointer-events-none"
        >
          <h2 className="text-3xl font-bold leading-tight mb-2">
            {current.title}
          </h2>
          <p className="text-xs text-gray-300 font-normal tracking-wide">
            {current.date} • {current.location}
          </p>
        </div>

        {/* Price Badge */}
        <div 
          key={`price-${currentIndex}`}
          className="absolute bottom-8 right-8 bg-white text-black font-semibold px-4 py-2 rounded-full text-xs shadow-md z-10 animate-slideUp pointer-events-none"
        >
          {current.price}
        </div>
      </div>

      {/* Sol Ox */}
      <button
        onClick={prevSlide}
        className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 z-30 cursor-pointer"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
      </button>

      {/* Sağ Ox */}
      <button
        onClick={nextSlide}
        className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 z-30 cursor-pointer"
      >
        <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
      </button>

    </div>
  );
};

export default HeroSlider;