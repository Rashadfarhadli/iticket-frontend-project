import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

export default function TicketsSection({ subTab, setSubTab }) {
  const navigate = useNavigate();

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Biletlər</h1>
        <div className="relative w-full sm:w-[280px]">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-xs" />
          </span>
          <input type="text" placeholder="Tədbir axtarın" className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-full text-xs text-gray-700 outline-none focus:border-gray-300" />
        </div>
      </div>

      <div className="flex gap-8 border-b border-gray-100 mb-16 overflow-x-auto no-scrollbar">
        {["upcoming", "past"].map((tab) => (
          <button key={tab} onClick={() => setSubTab(tab)} className={`pb-3 text-sm font-semibold relative cursor-pointer ${subTab === tab ? "text-gray-900" : "text-gray-400"}`}>
            {tab === "upcoming" ? "Gələcək tədbirlər" : "Keçmiş tədbirlər"}
            {subTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FFD700]" />}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center py-4 text-center">
        <div className="w-36 h-28 mb-6 flex items-center justify-center text-gray-300">
          <svg width="120" height="80" viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-gray-300" strokeWidth="1.2">
            <path d="M10 50h80M20 50V30h60v20M35 30V20h30v10M25 50v15M75 50v15" strokeLinecap="round"/>
            <path d="M15 55c5 3 15 3 20 0M65 55c5 3 15 3 20 0" strokeLinecap="round"/>
          </svg>
        </div>

        <h3 className="text-base font-bold text-gray-900 mb-2">
          {subTab === "upcoming" ? "Qarşıdan gələn tədbir biletiniz yoxdur" : "Keçmiş tədbir biletiniz yoxdur"}
        </h3>
        <p className="text-xs text-gray-400 max-w-xs mb-8 leading-relaxed">
          {subTab === "upcoming"
            ? "Hələ heç bir qarşıdan gələn tədbir üçün bilet almamısınız. Sevdiyiniz tədbirləri seçin və biletinizi indi alın!"
            : "Arxada qalan müddətdə heç bir tədbirdə iştirak etməmisiniz."}
        </p>
        <button onClick={() => navigate('/')} className="bg-[#FFD700] hover:bg-[#ffcc00] text-gray-900 font-medium px-7 py-3 rounded-full text-xs transition shadow-sm cursor-pointer">
          Tədbirlərə bax
        </button>
      </div>
    </div>
  );
}
