import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const initialNotifications = {
  eventReminders: { email: false, push: true, inApp: true },
  ticketReminders: { email: true, push: true, inApp: true },
  campaigns: { email: true, push: true, inApp: false },
  recommendations: { email: true, push: true, inApp: false }
};

// Cədvəl sətirləri (məzmun eyni struktura malikdir)
const notificationRows = [
  {
    key: "eventReminders",
    title: "Tədbir xəbərdarlıqları",
    desc: "Yeni tədbirlər, sevdiyiniz artistlərin konsertləri və yaxınlaşan tədbirlər barədə xəbərdar olun."
  },
  {
    key: "ticketReminders",
    title: "Bilet xəbərdarlıqları",
    desc: "Bilet alım, qaytarılması və sifariş statusu haqqında bildirişlər alın."
  },
  {
    key: "campaigns",
    title: "Kampaniya və endirimlər",
    desc: "Yalnız sizin marağınıza uyğun xüsusi kampaniya və endirimlər barədə məlumat alın."
  },
  {
    key: "recommendations",
    title: "Tövsiyələr",
    desc: "Əvvəlki bilet alışlarınıza əsasən tövsiyə olunan tədbirlər barədə xəbərdar olun."
  }
];

export default function NotificationsSection() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [savedNotifications, setSavedNotifications] = useState(initialNotifications);
  const [isNotificationsModified, setIsNotificationsModified] = useState(false);

  useEffect(() => {
    const hasChanged = JSON.stringify(notifications) !== JSON.stringify(savedNotifications);
    setIsNotificationsModified(hasChanged);
  }, [notifications, savedNotifications]);

  const handleNotificationChange = (rowKey, colKey) => {
    setNotifications(prev => ({
      ...prev,
      [rowKey]: {
        ...prev[rowKey],
        [colKey]: !prev[rowKey][colKey]
      }
    }));
  };

  const handleSave = () => {
    setSavedNotifications(notifications);
    setIsNotificationsModified(false);
    alert("Məlumatlar uğurla yadda saxlanıldı!");
  };

  const handleCancel = () => {
    setNotifications(savedNotifications);
    setIsNotificationsModified(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">Bildiriş ayarları</h1>

        {isNotificationsModified && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleCancel}
              className="px-5 py-2 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
            >
              Ləğv et
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-full bg-[#FFD700] hover:bg-[#ffcc00] text-xs font-semibold text-gray-900 transition shadow-xs cursor-pointer"
            >
              Yadda saxla
            </button>
          </div>
        )}
      </div>

      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 text-xs text-gray-400 font-medium">
              <th className="py-4 px-6 w-1/2 border-r border-gray-200">BİLDİRİŞ NÖVÜ</th>
              <th className="py-4 px-4 text-center border-r border-gray-200">EMAİL</th>
              <th className="py-4 px-4 text-center border-r border-gray-200">PUSH</th>
              <th className="py-4 px-4 text-center">IN-APP</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {notificationRows.map((row, rowIdx) => (
              <tr key={row.key} className={`${rowIdx !== notificationRows.length - 1 ? "border-b border-gray-200" : ""} hover:bg-gray-50/50 transition`}>
                <td className="py-5 px-6 border-r border-gray-200">
                  <strong className="block text-gray-900 font-bold mb-1">{row.title}</strong>
                  <span className="text-gray-400 leading-relaxed">{row.desc}</span>
                </td>
                {["email", "push", "inApp"].map((col, idx) => (
                  <td key={col} className={`py-5 px-4 text-center align-middle ${idx !== 2 ? 'border-r border-gray-200' : ''}`}>
                    <button
                      onClick={() => handleNotificationChange(row.key, col)}
                      className={`w-6 h-6 mx-auto rounded-md border flex items-center justify-center transition cursor-pointer ${
                        notifications[row.key][col]
                          ? "bg-gray-900 border-gray-900 text-white"
                          : "bg-white border-gray-300 text-transparent hover:border-gray-400"
                      }`}
                    >
                      <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
