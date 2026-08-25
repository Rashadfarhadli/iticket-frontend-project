import React, { useState } from "react";

export default function WishlistSection() {
  const [favoriteSubTab, setFavoriteSubTab] = useState("event");

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Sevimlilər</h1>

      <div className="flex gap-8 border-b border-gray-100 mb-12 overflow-x-auto no-scrollbar">
        {[
          { id: "event", label: "Tədbir" },
          { id: "artist", label: "İfaçı" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFavoriteSubTab(tab.id)}
            className={`pb-3 text-sm font-medium relative cursor-pointer transition-colors ${
              favoriteSubTab === tab.id ? "text-gray-900 font-semibold" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab.label}
            {favoriteSubTab === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FFD700]" />
            )}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h3 className="text-sm font-medium text-gray-400">
          {favoriteSubTab === "event" ? "Sizin favorit tədbiriniz yoxdur" : "Sizin favorit ifaçınız yoxdur"}
        </h3>
      </div>
    </div>
  );
}
