import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

export default function WalletSection() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Cüzdan</h1>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-medium px-5 py-2.5 rounded-full text-xs transition border border-gray-200 shadow-2xs cursor-pointer">
          <FontAwesomeIcon icon={faPlus} className="text-xs text-gray-500" /> Balansı artır
        </button>
      </div>

      <div className="py-4 border-b border-gray-100 mb-8 flex items-center gap-2 text-sm text-gray-800">
        <span className="text-gray-500 font-medium">Cüzdan balansı:</span>
        <strong className="font-bold text-gray-900">0 ₼</strong>
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-bold text-gray-900">Balans əməliyyatları</h3>
      </div>

      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-xs text-gray-400">
          Hesabınızda tranzaksiya yoxdur.
        </p>
      </div>
    </div>
  );
}
