import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotate } from "@fortawesome/free-solid-svg-icons";

export default function PasswordSection() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">Şifrəni dəyiş</h1>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition shadow-xs cursor-pointer">
          <FontAwesomeIcon icon={faRotate} className="text-xs text-gray-500" /> Şifrəni dəyiş
        </button>
      </div>

      <div className="max-w-md flex flex-col gap-1.5">
        <label className="text-xs font-normal text-gray-500">Şifrə</label>
        <div className="relative flex items-center">
          <input
            type="password"
            value="*******"
            disabled
            className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-2xl text-xs text-gray-400 outline-none cursor-not-allowed select-none"
          />
        </div>
      </div>
    </div>
  );
}
