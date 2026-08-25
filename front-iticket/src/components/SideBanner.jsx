import React from 'react';

const SideBanner = () => {
  return (
    <div className="relative w-full max-w-[310px] lg:w-[310px] h-[400px] lg:h-[470px] rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer group select-none">
      
      {/* 1. ARXA FON ŞƏKİLİ */}
      <img
        src="https://cdn.iticket.az/promotion/right/bg.webp"
        alt="Arxa Fon"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Tündləşdirmə layer-i */}
      <div className="absolute inset-0 bg-black/5" />

      {/* 2. KARTIN ÖZ ŞƏKİLİ (Yavaş-yavaş yuxarı/aşağı gedən animasiya) */}
      <div className="absolute inset-0 flex items-center justify-center p-4 z-10">
        <img
          src="https://cdn.iticket.az/promotion/right/card.webp"
          alt="Kart"
          className="max-w-[100%] max-h-[1200%] object-contain filter drop-shadow-2xl animate-float"
        />
      </div>

    </div>
  );
};

export default SideBanner;