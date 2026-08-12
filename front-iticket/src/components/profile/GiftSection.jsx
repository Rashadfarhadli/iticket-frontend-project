import React, { useState } from "react";

export default function GiftSection() {
  // Hədiyyə kartı üçün şəkil URL state-i və input nömrəsi
  const [giftCardImage, setGiftCardImage] = useState("BURAYA_ŞƏKİL_LİNKİNİ_YAZ");
  const [giftCode, setGiftCode] = useState("");

  return (
    <div className="max-w-[480px]">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">iGift hədiyyə kartı</h1>
      <p className="text-xs text-gray-400 mb-6 pb-4 border-b border-gray-100">
        Zəhmət olmasa, iGift hədiyyə kartının məlumatlarını daxil edin
      </p>

      <div className="mb-8">
        <div className="relative w-full h-[260px] rounded-2xl overflow-hidden shadow-md bg-[#FFD700] flex flex-col justify-between p-6 select-none">

          <img
            src={giftCardImage}
            alt="Gift Card Background"
            className="absolute inset-0 w-full h-full object-cover z-0"
            onError={(e) => { e.target.style.display = 'none'; }}
          />

          <div className="absolute inset-0 bg-black/10 z-0 pointer-events-none" />

          <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap font-bold text-6xl tracking-widest text-white overflow-hidden p-4 z-10">
            iGIFT iGIFT iGIFT iGIFT
          </div>

          <div className="flex items-center gap-2 z-20">
            <div className="bg-white px-2.5 py-1 rounded-md font-extrabold text-sm tracking-tighter shadow-xs">
              <span className="text-gray-900">i</span><span className="text-[#FFD700] bg-gray-900 px-0.5 rounded-xs">gift</span><span className="text-gray-500 text-[10px]">.az</span>
            </div>
            <span className="text-xs font-medium italic text-gray-800 font-serif">Hədiyyə kartı</span>
          </div>

          <div className="absolute right-[-20px] bottom-[-20px] w-64 h-64 pointer-events-none opacity-90 z-20">
            <svg viewBox="0 0 200 200" fill="white" className="w-full h-full drop-shadow-md">
              <path d="M100 100 C 130 60, 160 40, 180 50 C 160 80, 130 90, 100 100 Z" opacity="0.95"/>
              <path d="M100 100 C 60 130, 40 160, 50 180 C 80 160, 90 130, 100 100 Z" opacity="0.95"/>
              <path d="M100 100 C 120 130, 150 160, 170 150 C 150 120, 120 110, 100 100 Z" opacity="0.8"/>
              <path d="M100 100 C 70 60, 40 50, 30 70 C 60 90, 80 100, 100 100 Z" opacity="0.8"/>
              <circle cx="100" cy="100" r="15" fill="#FFF" />
              <path d="M0 130 Q 100 110, 200 160 L 200 200 L 0 200 Z" fill="white" opacity="0.2"/>
            </svg>
          </div>

          <div className="z-20 mt-auto">
            <div className="text-gray-700 font-mono text-base tracking-[0.2em] mb-2 font-semibold">
              1234 5678 9000 0000
            </div>
            <div className="text-gray-600 font-mono text-xs font-medium">
              08 / 2026
            </div>
          </div>

          <div className="absolute left-0 top-0 bottom-0 w-3 border-r-2 border-dashed border-white/40 pointer-events-none z-20" />
        </div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Kart kodunu daxil edin"
          value={giftCode}
          onChange={(e) => setGiftCode(e.target.value)}
          className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-xs text-gray-900 outline-none focus:border-gray-400 transition shadow-xs"
        />
      </div>

      <p className="text-xs text-gray-500 mb-6">
        Hədiyyə kartının balansı iTicket cüzdanınıza köçüriləcək.
      </p>

      <button className="w-full bg-[#FFD700] hover:bg-[#ffcc00] text-gray-900 font-semibold py-3.5 rounded-2xl text-xs transition shadow-xs cursor-pointer">
        Balansı köçür
      </button>
    </div>
  );
}
