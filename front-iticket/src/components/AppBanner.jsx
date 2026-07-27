import React from "react";

const AppBanner = () => {
  return (
    <div className="w-full max-w-7xl mx-auto my-12 px-4">
      {/* 
        Custom CSS Animasiyaları üçün <style> bloku:
        Nöqtələrin yuxarı-aşağı və sağa-sola yüngülcə süzülməsi üçün.
      */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.4; }
          50% { transform: translateY(-10px) translateX(6px); opacity: 0.9; }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.7; }
          50% { transform: translateY(8px) translateX(-8px); opacity: 0.3; }
        }
        .animate-float-1 {
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-float-2 {
          animation: float-reverse 5s ease-in-out infinite;
        }
        .animate-float-3 {
          animation: float-slow 6s ease-in-out infinite 1s;
        }
      `}</style>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#FFFDF0] via-[#FFF9D2] to-[#FFE885] p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 border border-amber-100/50">
        
        {/* ================= TƏRPƏNƏN SARI NÖQTƏLƏR (PARTICLES) ================= */}
        {/* Nöqtə 1 (Sağ Yuxarıda) */}
        <span className="absolute top-1/4 right-[28%] w-2.5 h-2.5 bg-amber-400/80 rounded-full blur-[0.5px] animate-float-1 pointer-events-none" />
        
        {/* Nöqtə 2 (Sol Aşağının Ortası) */}
        <span className="absolute bottom-1/3 left-[30%] w-2 h-2 bg-amber-500/70 rounded-full blur-[0.5px] animate-float-2 pointer-events-none" />
        
        {/* Nöqtə 3 (Düymələrin Altında) */}
        <span className="absolute bottom-1/4 right-[52%] w-1.5 h-1.5 bg-amber-400/90 rounded-full animate-float-3 pointer-events-none" />
        
        {/* Nöqtə 4 (Uzaq Sol) */}
        <span className="absolute top-1/3 left-[5%] w-2 h-2 bg-amber-300/80 rounded-full blur-[1px] animate-float-1 pointer-events-none" />
        
        {/* Nöqtə 5 (Kiçik Parıltı) */}
        <span className="absolute top-12 right-[15%] w-1.5 h-1.5 bg-amber-300 rounded-full animate-ping opacity-30 pointer-events-none" />

        {/* Sol Tərəf - Mətnlər */}
        <div className="relative z-10 max-w-xl space-y-3 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
            Növbəti <span className="text-[#EAB308]">vizual səyahətinizi</span> tapın.
          </h2>
          <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed">
            iTicket.AZ tətbiqi bütün növ tədbirlərə (teatr, idman, konsertlər, sərgilər və s.) biletləri əldə etməyi asan və sürətli edir.
          </p>
        </div>

        {/* Sağ Tərəf - App Mağaza Düymələri */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
          {/* Google Play */}
          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-black text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 transition duration-200 shadow-sm"
          >
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L18.81,13.97C20.14,13.2 20.14,11.8 18.81,11.03L16.81,9.88L14.81,11.88L16.81,15.12M4.5,2.85L13.27,11.62L11.85,13.04L4.5,2.85M4.5,21.15L11.85,13.8L13.27,15.22L4.5,21.15Z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-gray-300">GET IT ON</div>
              <div className="text-sm font-bold leading-none">Google Play</div>
            </div>
          </a>

          {/* App Store */}
          <a
            href="https://apple.com/app-store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-black text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 transition duration-200 shadow-sm"
          >
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.09,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-wider font-semibold text-gray-300">Download on the</div>
              <div className="text-sm font-bold leading-none">App Store</div>
            </div>
          </a>
        </div>

      </div>
    </div>
  );
};

export default AppBanner;