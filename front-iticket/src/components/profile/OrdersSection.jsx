import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClockRotateLeft } from "@fortawesome/free-solid-svg-icons";

const orderTabs = [
  "Hamısı",
  "Tamamlanıb",
  "Ödəniş gözlənilir",
  "Bronlanıb",
  "Vaxtı bitib",
  "Ləğv edilib",
  "Vəsait geri qaytarılıb"
];

const mockOrders = [
  { id: "6162607", pin: "2620", date: "21 mart 2026", count: 4, price: "0.00 ₼" },
  { id: "6162461", pin: "2305", date: "21 mart 2026", count: 4, price: "0.00 ₼" },
  { id: "6162314", pin: "7866", date: "21 mart 2026", count: 4, price: "0.00 ₼" },
];

export default function OrdersSection() {
  const [orderSubTab, setOrderSubTab] = useState("Hamısı");

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Sifarişlər</h1>

      <div className="flex gap-6 border-b border-gray-100 mb-8 overflow-x-auto">
        {orderTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setOrderSubTab(tab)}
            className={`pb-3 text-xs sm:text-sm font-medium relative cursor-pointer whitespace-nowrap ${orderSubTab === tab ? "text-gray-900 font-semibold" : "text-gray-400 hover:text-gray-600"}`}
          >
            {tab}
            {orderSubTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FFD700]" />}
          </button>
        ))}
      </div>

      {(orderSubTab === "Hamısı" || orderSubTab === "Vaxtı bitib") ? (
        <div className="space-y-4">
          {mockOrders.map((order, idx) => (
            <div key={idx} className="p-4 rounded-2xl border border-gray-100 bg-white shadow-xs hover:border-gray-200 transition">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-500">
                  Sifariş №: <strong className="text-gray-900 font-bold">#{order.id}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#FFF2F2] text-[#E53935]">
                  <FontAwesomeIcon icon={faClockRotateLeft} className="text-[10px]" /> Vaxtı bitib
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <div>
                  PIN: <strong className="text-gray-900 font-semibold">{order.pin}</strong>
                  <span className="mx-2 text-gray-300">•</span>
                  Tarix: <strong className="text-gray-900 font-semibold">{order.date}</strong>
                  <span className="mx-2 text-gray-300">•</span>
                  Biletlər: <strong className="text-gray-900 font-semibold">{order.count}</strong>
                </div>
                <div>
                  Qiymət: <strong className="text-gray-900 font-bold">{order.price}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h3 className="text-sm font-bold text-gray-900 mb-1">
            Hazırda {orderSubTab.toLowerCase()} sifariş yoxdur
          </h3>
          <p className="text-xs text-gray-400">
            Yeni sifariş etdikdə onlar burada görünəcək.
          </p>
        </div>
      )}
    </div>
  );
}
