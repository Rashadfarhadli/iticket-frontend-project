import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faXmark } from "@fortawesome/free-solid-svg-icons";

export default function ReturnsSection() {
  const [returnSubTab, setReturnSubTab] = useState("Gözləmədə");
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [orderNumberInput, setOrderNumberInput] = useState("");

  return (
    <>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Qaytarma sorğuları</h1>
          <button
            onClick={() => setIsReturnModalOpen(true)}
            className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-medium px-5 py-2.5 rounded-full text-xs transition border border-gray-200 shadow-2xs cursor-pointer"
          >
            <FontAwesomeIcon icon={faPlus} className="text-xs text-gray-500" /> Yeni sorğu yarat
          </button>
        </div>

        <div className="flex gap-8 border-b border-gray-100 mb-16 overflow-x-auto no-scrollbar">
          {[
            { id: "Gözləmədə", label: "Gözləmədə" },
            { id: "Qəbul edildi", label: "Qəbul edildi" },
            { id: "İmtina edildi", label: "İmtina edildi" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setReturnSubTab(tab.id)}
              className={`pb-3 text-sm font-medium relative cursor-pointer transition-colors ${
                returnSubTab === tab.id ? "text-gray-900 font-semibold" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab.label}
              {returnSubTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FFD700]" />
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center py-16 text-center">
          <h3 className="text-sm font-bold text-gray-900 mb-1">
            {returnSubTab === "Gözləmədə" && "Gözləmədə olan sorğu yoxdur"}
            {returnSubTab === "Qəbul edildi" && "Qəbul edilmiş sorğu yoxdur"}
            {returnSubTab === "İmtina edildi" && "İmtina edilmiş sorğu yoxdur"}
          </h3>
          <p className="text-xs text-gray-400">
            Hazırda bu bölmədə heç bir sorğu mövcud deyil.
          </p>
        </div>
      </div>

      {/* BİLETİ QAYTARMA MODALI (Return Request Modal - Exact UI) */}
      {isReturnModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-[440px] rounded-2xl shadow-2xl overflow-hidden p-6 relative animate-in fade-in zoom-in duration-200">

            {/* Header & Close Button */}
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900 tracking-tight">Biletinizi form vasitəsilə qaytarın</h3>
              <button
                onClick={() => setIsReturnModalOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} className="text-sm" />
              </button>
            </div>

            {/* Input Field */}
            <div className="flex flex-col gap-1.5 mb-6">
              <label className="text-xs text-gray-500 font-normal">Sifariş nömrəsi</label>
              <input
                type="text"
                placeholder=""
                value={orderNumberInput}
                onChange={(e) => setOrderNumberInput(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 outline-none focus:border-gray-400 transition shadow-2xs"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setIsReturnModalOpen(false);
                }}
                className="w-full bg-[#FFD700] hover:bg-[#ffcc00] text-gray-900 font-medium py-3 rounded-xl text-xs transition shadow-2xs cursor-pointer text-center"
              >
                Davam et
              </button>
              <button
                onClick={() => setIsReturnModalOpen(false)}
                className="w-full bg-white hover:bg-gray-50 text-gray-800 font-medium py-3 rounded-xl text-xs transition border border-gray-200 shadow-2xs cursor-pointer text-center"
              >
                Ləğv et
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
