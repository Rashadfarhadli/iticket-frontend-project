import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

export default function TransfersSection({ transferSubTab, setTransferSubTab, pastTransfersOpen, setPastTransfersOpen }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Transferlər</h1>

      <div className="flex gap-8 border-b border-gray-100 mb-8 overflow-x-auto no-scrollbar">
        {["incoming", "sent"].map((tab) => (
          <button key={tab} onClick={() => setTransferSubTab(tab)} className={`pb-3 text-sm font-semibold relative cursor-pointer ${transferSubTab === tab ? "text-gray-900" : "text-gray-400"}`}>
            {tab === "incoming" ? "Gələnələr" : "Göndərilənlər"}
            {transferSubTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FFD700]" />}
          </button>
        ))}
      </div>

      <div className="py-16 text-center text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
        {transferSubTab === "incoming"
          ? "Hazırda təsdiqinizə ehtiyac duyan transfer yoxdur. Sizə göndərilən yeni transferlər olduqda bildiriş alacaqsınız."
          : "Hazırda göndərdiyiniz aktiv transfer yoxdur."}
      </div>

      <div className="mt-12">
        <button onClick={() => setPastTransfersOpen(!pastTransfersOpen)} className="flex items-center justify-between w-full py-2 text-sm font-bold text-gray-900 cursor-pointer">
          <span>Keçmiş transferlər</span>
          <FontAwesomeIcon icon={pastTransfersOpen ? faChevronUp : faChevronDown} className="text-xs text-gray-400" />
        </button>
        {pastTransfersOpen && <div className="py-4 text-center text-xs text-gray-400">Keçmiş transfer tarixçəniz boşdur.</div>}
      </div>
    </div>
  );
}
