import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faPen, faCalendar, faChevronDown, faTrashCan } from "@fortawesome/free-solid-svg-icons";

const initialUserData = {
  id: "1133718",
  email: "farhadlirashad9@gmail.com",
  phone: "+994513669273",
  name: "Rashad",
  surname: "Farhadli",
  birthdate: "04.02.2005",
  country: "Azərbaycan",
  gender: "Kişi"
};

export default function SettingsSection() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState(initialUserData);
  const [savedData, setSavedData] = useState(initialUserData);
  const [isModified, setIsModified] = useState(false);

  useEffect(() => {
    const hasChanged =
      userData.name !== savedData.name ||
      userData.surname !== savedData.surname ||
      userData.birthdate !== savedData.birthdate ||
      userData.country !== savedData.country ||
      userData.gender !== savedData.gender;

    setIsModified(hasChanged);
  }, [userData, savedData]);

  const handleChange = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setSavedData(userData);
    setIsModified(false);
    alert("Məlumatlar uğurla yadda saxlanıldı!");
  };

  const handleCancel = () => {
    setUserData(savedData);
    setIsModified(false);
  };

  // Hesabın db.json-dan silinməsi və sistemdən atılması funksiyası
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm("Hesabınızı silmək istədiyinizə əminsinizmi? Bu əməliyyat geri qaytarılmır.");

    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/users/${userData.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error("Hesab bazadan silinərkən xəta baş verdi.");
      }

      localStorage.clear();
      sessionStorage.clear();

      alert("Hesabınız bazadan və sistemdən tamamilə silindi.");

      navigate('/');
      window.location.reload();

    } catch (error) {
      console.error("Xəta:", error);
      localStorage.clear();
      sessionStorage.clear();
      navigate('/');
      window.location.reload();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">Hesab məlumatları</h1>

        {isModified && (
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-6">

        {/* ID */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-normal text-gray-500">ID</label>
          <div className="relative flex items-center">
            <input
              type="text"
              value={userData.id}
              disabled
              className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-2xl text-xs text-gray-500 outline-none"
            />
            <FontAwesomeIcon icon={faCopy} className="absolute right-4 text-gray-400 text-xs cursor-pointer hover:text-gray-600" />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-normal text-gray-500">Email</label>
            <FontAwesomeIcon icon={faPen} className="text-gray-400 text-xs cursor-pointer hover:text-gray-600" />
          </div>
          <div className="relative flex items-center">
            <input
              type="email"
              value={userData.email}
              disabled
              className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-2xl text-xs text-gray-500 outline-none"
            />
            <FontAwesomeIcon icon={faCopy} className="absolute right-4 text-gray-400 text-xs cursor-pointer hover:text-gray-600" />
          </div>
        </div>

        {/* Mobil nömrə */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-normal text-gray-500">Mobil nömrə</label>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 cursor-pointer hover:text-gray-600 flex items-center gap-1">
                <FontAwesomeIcon icon={faPen} className="text-[10px]" />
              </span>
              <button className="text-xs font-semibold text-gray-900 flex items-center gap-1 hover:underline cursor-pointer">
                Təsdiqlə
              </button>
            </div>
          </div>
          <div className="relative flex items-center bg-gray-50/50 border border-gray-200 rounded-2xl px-4 py-3">
            <span className="flex items-center gap-1.5 text-xs font-medium text-gray-800 mr-2">
              🇦🇿 <FontAwesomeIcon icon={faChevronDown} className="text-[10px] text-gray-400" />
            </span>
            <input
              type="text"
              value={userData.phone}
              disabled
              className="w-full bg-transparent text-xs text-gray-500 outline-none cursor-not-allowed"
            />
          </div>
          <span className="text-[11px] text-red-500 font-medium">Nömrə təsdiqlənməyib!</span>
        </div>

        {/* Ad */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-normal text-gray-500">Ad</label>
          <input
            type="text"
            value={userData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl text-xs text-gray-900 outline-none focus:border-gray-400 transition"
          />
        </div>

        {/* Soyad */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-normal text-gray-500">Soyad</label>
          <input
            type="text"
            value={userData.surname}
            onChange={(e) => handleChange("surname", e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl text-xs text-gray-900 outline-none focus:border-gray-400 transition"
          />
        </div>

        {/* Doğum günü */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-normal text-gray-500">Doğum günü</label>
          <div className="relative flex items-center">
            <input
              type="text"
              value={userData.birthdate}
              onChange={(e) => handleChange("birthdate", e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl text-xs text-gray-900 outline-none focus:border-gray-400 transition"
            />
            <FontAwesomeIcon icon={faCalendar} className="absolute right-4 text-gray-400 text-xs pointer-events-none" />
          </div>
        </div>

        {/* Ölkə */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-normal text-gray-500">Ölkə</label>
          <div className="relative flex items-center">
            <select
              value={userData.country}
              onChange={(e) => handleChange("country", e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl text-xs text-gray-700 outline-none focus:border-gray-400 transition appearance-none cursor-pointer"
            >
              <option value="">Ölkə seç</option>
              <option value="Azərbaycan">Azərbaycan</option>
              <option value="Türkiyə">Türkiyə</option>
              <option value="Digər">Digər</option>
            </select>
            <FontAwesomeIcon icon={faChevronDown} className="absolute right-4 text-gray-400 text-xs pointer-events-none" />
          </div>
        </div>

        {/* Cins */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-normal text-gray-500">Cins</label>
          <div className="flex gap-3">
            {["Kişi", "Qadın"].map((genderOption) => {
              const isSelected = userData.gender === genderOption;
              return (
                <button
                  key={genderOption}
                  type="button"
                  onClick={() => handleChange("gender", genderOption)}
                  className={`flex-1 py-3 px-6 rounded-2xl text-xs font-medium border transition cursor-pointer ${
                    isSelected
                      ? "border-gray-900 text-gray-900 bg-white shadow-xs"
                      : "border-gray-200 text-gray-500 bg-white hover:border-gray-300"
                  }`}
                >
                  {genderOption}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Hesabı sil */}
      <div className="mt-16 pt-6">
        <button
          onClick={handleDeleteAccount}
          className="flex items-center gap-2 text-xs font-semibold text-gray-700 hover:text-red-600 transition cursor-pointer"
        >
          <FontAwesomeIcon icon={faTrashCan} className="text-gray-400 hover:text-red-600" /> Hesabı sil
        </button>
      </div>
    </div>
  );
}
