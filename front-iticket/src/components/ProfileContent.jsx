import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronDown, faChevronUp, faMagnifyingGlass, 
  faClockRotateLeft, faPen, faCopy, faCalendar, faTrashCan, faPlus,
  faRotate, faCheck, faXmark
} from '@fortawesome/free-solid-svg-icons';

export default function ProfileContent({ 
  activeTab, 
  subTab, 
  setSubTab, 
  transferSubTab, 
  setTransferSubTab, 
  pastTransfersOpen, 
  setPastTransfersOpen 
}) {
  const navigate = useNavigate();
  const [orderSubTab, setOrderSubTab] = useState("Hamısı");
  const [favoriteSubTab, setFavoriteSubTab] = useState("event");
  const [returnSubTab, setReturnSubTab] = useState("Gözləmədə");

  // Qaytarma sorğusu modalı üçün state
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [orderNumberInput, setOrderNumberInput] = useState("");

  // Hədiyyə kartı üçün şəkil URL state-i və input nömrəsi
  const [giftCardImage, setGiftCardImage] = useState("BURAYA_ŞƏKİL_LİNKİNİ_YAZ");
  const [giftCode, setGiftCode] = useState("");

  // Hesab məlumatları üçün state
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

  const [userData, setUserData] = useState(initialUserData);
  const [savedData, setSavedData] = useState(initialUserData);
  const [isModified, setIsModified] = useState(false);

  // Bildiriş ayarları üçün state
  const initialNotifications = {
    eventReminders: { email: false, push: true, inApp: true },
    ticketReminders: { email: true, push: true, inApp: true },
    campaigns: { email: true, push: true, inApp: false },
    recommendations: { email: true, push: true, inApp: false }
  };

  const [notifications, setNotifications] = useState(initialNotifications);
  const [savedNotifications, setSavedNotifications] = useState(initialNotifications);
  const [isNotificationsModified, setIsNotificationsModified] = useState(false);

  // Hesab məlumatlarının dəyişib-dəyişmədiyini izləmək
  useEffect(() => {
    const hasChanged = 
      userData.name !== savedData.name ||
      userData.surname !== savedData.surname ||
      userData.birthdate !== savedData.birthdate ||
      userData.country !== savedData.country ||
      userData.gender !== savedData.gender;

    setIsModified(hasChanged);
  }, [userData, savedData]);

  // Bildiriş ayarlarının dəyişib-dəyişmədiyini izləmək
  useEffect(() => {
    const hasChanged = JSON.stringify(notifications) !== JSON.stringify(savedNotifications);
    setIsNotificationsModified(hasChanged);
  }, [notifications, savedNotifications]);

  const handleChange = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (rowKey, colKey) => {
    setNotifications(prev => ({
      ...prev,
      [rowKey]: {
        ...prev[rowKey],
        [colKey]: !prev[rowKey][colKey]
      }
    }));
  };

  const handleSave = async () => {
    try {
      setSavedData(userData);
      setSavedNotifications(notifications);
      setIsModified(false);
      setIsNotificationsModified(false);
      alert("Məlumatlar uğurla yadda saxlanıldı!");
    } catch (error) {
      console.error("Xəta baş verdi:", error);
    }
  };

  const handleCancel = () => {
    setUserData(savedData);
    setNotifications(savedNotifications);
    setIsModified(false);
    setIsNotificationsModified(false);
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

  return (
    <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 min-h-[600px] relative">
      
      {/* BİLETLƏR BÖLMƏSİ */}
      {activeTab === "tickets" && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Biletlər</h1>
            <div className="relative w-[280px]">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                <FontAwesomeIcon icon={faMagnifyingGlass} className="text-xs" />
              </span>
              <input type="text" placeholder="Tədbir axtarın" className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-full text-xs text-gray-700 outline-none focus:border-gray-300" />
            </div>
          </div>

          <div className="flex gap-8 border-b border-gray-100 mb-16">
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
      )}

      {/* TRANSFERLƏR BÖLMƏSİ */}
      {activeTab === "transfers" && (
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Transferlər</h1>
          
          <div className="flex gap-8 border-b border-gray-100 mb-8">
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
      )}

      {/* SİFARİŞLƏR BÖLMƏSİ */}
      {activeTab === "orders" && (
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
      )}

      {/* SEVİMLİLƏR BÖLMƏSİ (WISHLIST) */}
      {activeTab === "wishlist" && (
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Sevimlilər</h1>
          
          <div className="flex gap-8 border-b border-gray-100 mb-12">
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
      )}

      {/* CÜZDAN BÖLMƏSİ (WALLET) */}
      {activeTab === "wallet" && (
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
      )}

      {/* iGIFT HƏDİYYƏ KARTI BÖLMƏSİ (path: /profile/gift) */}
      {activeTab === "gift" && (
        <div className="max-w-[480px]">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">iGift hədiyyə kartı</h1>
          <p className="text-xs text-gray-400 mb-6 pb-4 border-b border-gray-100">
            Zəhmət olmasa, iGift hədiyyə kartının məlumatlarını daxil edin
          </p>

          <div className="mb-8">
            <div className="relative w-full h-[260px] rounded-2xl overflow-hidden shadow-md bg-[#FFD700] flex flex-col justify-between p-6 select-none">
              
              <img 
                src={giftCardImage} 
                alt="Gift Card Background" 
                className="absolute inset-0 w-full h-full object-cover z-0"
                onError={(e) => { e.target.style.display = 'none'; }} 
              />

              <div className="absolute inset-0 bg-black/10 z-0 pointer-events-none" />

              <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap font-bold text-6xl tracking-widest text-white overflow-hidden p-4 z-10">
                iGIFT iGIFT iGIFT iGIFT
              </div>

              <div className="flex items-center gap-2 z-20">
                <div className="bg-white px-2.5 py-1 rounded-md font-extrabold text-sm tracking-tighter shadow-xs">
                  <span className="text-gray-900">i</span><span className="text-[#FFD700] bg-gray-900 px-0.5 rounded-xs">gift</span><span className="text-gray-500 text-[10px]">.az</span>
                </div>
                <span className="text-xs font-medium italic text-gray-800 font-serif">Hədiyyə kartı</span>
              </div>

              <div className="absolute right-[-20px] bottom-[-20px] w-64 h-64 pointer-events-none opacity-90 z-20">
                <svg viewBox="0 0 200 200" fill="white" className="w-full h-full drop-shadow-md">
                  <path d="M100 100 C 130 60, 160 40, 180 50 C 160 80, 130 90, 100 100 Z" opacity="0.95"/>
                  <path d="M100 100 C 60 130, 40 160, 50 180 C 80 160, 90 130, 100 100 Z" opacity="0.95"/>
                  <path d="M100 100 C 120 130, 150 160, 170 150 C 150 120, 120 110, 100 100 Z" opacity="0.8"/>
                  <path d="M100 100 C 70 60, 40 50, 30 70 C 60 90, 80 100, 100 100 Z" opacity="0.8"/>
                  <circle cx="100" cy="100" r="15" fill="#FFF" />
                  <path d="M0 130 Q 100 110, 200 160 L 200 200 L 0 200 Z" fill="white" opacity="0.2"/>
                </svg>
              </div>

              <div className="z-20 mt-auto">
                <div className="text-gray-700 font-mono text-base tracking-[0.2em] mb-2 font-semibold">
                  1234 5678 9000 0000
                </div>
                <div className="text-gray-600 font-mono text-xs font-medium">
                  08 / 2026
                </div>
              </div>

              <div className="absolute left-0 top-0 bottom-0 w-3 border-r-2 border-dashed border-white/40 pointer-events-none z-20" />
            </div>
          </div>

          <div className="mb-4">
            <input 
              type="text" 
              placeholder="Kart kodunu daxil edin" 
              value={giftCode}
              onChange={(e) => setGiftCode(e.target.value)}
              className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-xs text-gray-900 outline-none focus:border-gray-400 transition shadow-xs" 
            />
          </div>

          <p className="text-xs text-gray-500 mb-6">
            Hədiyyə kartının balansı iTicket cüzdanınıza köçüriləcək.
          </p>

          <button className="w-full bg-[#FFD700] hover:bg-[#ffcc00] text-gray-900 font-semibold py-3.5 rounded-2xl text-xs transition shadow-xs cursor-pointer">
            Balansı köçür
          </button>
        </div>
      )}

      {/* ŞİFRƏNİ DƏYİŞ BÖLMƏSİ (path: /profile/password) */}
      {activeTab === "password" && (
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
      )}

      {/* BİLDİRİŞ AYARLARI BÖLMƏSİ (path: /profile/notifications) */}
      {activeTab === "notifications" && (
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
                
                {/* 1. Tədbir xəbərdarlıqları */}
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition">
                  <td className="py-5 px-6 border-r border-gray-200">
                    <strong className="block text-gray-900 font-bold mb-1">Tədbir xəbərdarlıqları</strong>
                    <span className="text-gray-400 leading-relaxed">Yeni tədbirlər, sevdiyiniz artistlərin konsertləri və yaxınlaşan tədbirlər barədə xəbərdar olun.</span>
                  </td>
                  {["email", "push", "inApp"].map((col, idx) => (
                    <td key={col} className={`py-5 px-4 text-center align-middle ${idx !== 2 ? 'border-r border-gray-200' : ''}`}>
                      <button 
                        onClick={() => handleNotificationChange("eventReminders", col)}
                        className={`w-6 h-6 mx-auto rounded-md border flex items-center justify-center transition cursor-pointer ${
                          notifications.eventReminders[col] 
                            ? "bg-gray-900 border-gray-900 text-white" 
                            : "bg-white border-gray-300 text-transparent hover:border-gray-400"
                        }`}
                      >
                        <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                      </button>
                    </td>
                  ))}
                </tr>

                {/* 2. Bilet xəbərdarlıqları */}
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition">
                  <td className="py-5 px-6 border-r border-gray-200">
                    <strong className="block text-gray-900 font-bold mb-1">Bilet xəbərdarlıqları</strong>
                    <span className="text-gray-400 leading-relaxed">Bilet alım, qaytarılması və sifariş statusu haqqında bildirişlər alın.</span>
                  </td>
                  {["email", "push", "inApp"].map((col, idx) => (
                    <td key={col} className={`py-5 px-4 text-center align-middle ${idx !== 2 ? 'border-r border-gray-200' : ''}`}>
                      <button 
                        onClick={() => handleNotificationChange("ticketReminders", col)}
                        className={`w-6 h-6 mx-auto rounded-md border flex items-center justify-center transition cursor-pointer ${
                          notifications.ticketReminders[col] 
                            ? "bg-gray-900 border-gray-900 text-white" 
                            : "bg-white border-gray-300 text-transparent hover:border-gray-400"
                        }`}
                      >
                        <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                      </button>
                    </td>
                  ))}
                </tr>

                {/* 3. Kampaniya və endirimlər */}
                <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition">
                  <td className="py-5 px-6 border-r border-gray-200">
                    <strong className="block text-gray-900 font-bold mb-1">Kampaniya və endirimlər</strong>
                    <span className="text-gray-400 leading-relaxed">Yalnız sizin marağınıza uyğun xüsusi kampaniya və endirimlər barədə məlumat alın.</span>
                  </td>
                  {["email", "push", "inApp"].map((col, idx) => (
                    <td key={col} className={`py-5 px-4 text-center align-middle ${idx !== 2 ? 'border-r border-gray-200' : ''}`}>
                      <button 
                        onClick={() => handleNotificationChange("campaigns", col)}
                        className={`w-6 h-6 mx-auto rounded-md border flex items-center justify-center transition cursor-pointer ${
                          notifications.campaigns[col] 
                            ? "bg-gray-900 border-gray-900 text-white" 
                            : "bg-white border-gray-300 text-transparent hover:border-gray-400"
                        }`}
                      >
                        <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                      </button>
                    </td>
                  ))}
                </tr>

                {/* 4. Tövsiyələr */}
                <tr className="hover:bg-gray-50/50 transition">
                  <td className="py-5 px-6 border-r border-gray-200">
                    <strong className="block text-gray-900 font-bold mb-1">Tövsiyələr</strong>
                    <span className="text-gray-400 leading-relaxed">Əvvəlki bilet alışlarınıza əsasən tövsiyə olunan tədbirlər barədə xəbərdar olun.</span>
                  </td>
                  {["email", "push", "inApp"].map((col, idx) => (
                    <td key={col} className={`py-5 px-4 text-center align-middle ${idx !== 2 ? 'border-r border-gray-200' : ''}`}>
                      <button 
                        onClick={() => handleNotificationChange("recommendations", col)}
                        className={`w-6 h-6 mx-auto rounded-md border flex items-center justify-center transition cursor-pointer ${
                          notifications.recommendations[col] 
                            ? "bg-gray-900 border-gray-900 text-white" 
                            : "bg-white border-gray-300 text-transparent hover:border-gray-400"
                        }`}
                      >
                        <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                      </button>
                    </td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* QAYTARMA SORĞULARI BÖLMƏSİ (path: /profile/returns) */}
      {activeTab === "returns" && (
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

          <div className="flex gap-8 border-b border-gray-100 mb-16">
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
      )}

      {/* HESAB MƏLUMATLARI BÖLMƏSİ */}
      {activeTab === "settings" && (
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
      )}

      {/* DİGƏR BÖLMƏLƏR ÜÇÜN */}
      {!["tickets", "transfers", "orders", "wishlist", "wallet", "gift", "password", "notifications", "returns", "settings"].includes(activeTab) && (
        <div className="flex items-center justify-center h-full text-gray-400 text-sm py-20">
          Bu bölmə hələ hazırlanır...
        </div>
      )}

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

    </div>
  );
}