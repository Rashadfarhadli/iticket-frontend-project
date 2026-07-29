import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMagnifyingGlass, 
  faTicket, 
  faRightLeft, 
  faFileLines, 
  faUser, 
  faHeart, 
  faWallet, 
  faGift, 
  faLock, 
  faGear, 
  faRotateRight, 
  faCircleQuestion, 
  faRightFromBracket,
  faMoon
} from '@fortawesome/free-solid-svg-icons';
import { faBell } from '@fortawesome/free-regular-svg-icons'; // <-- Zəng ikonu buradan gəlir (içi boş/outline)
import toast, { Toaster } from 'react-hot-toast';
import AuthModal from '../../src/auth/AuthModal';

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    
    toast.success("Uğurla daxil olundu!", {
      position: "top-right",
      duration: 3000,
      style: {
        background: '#333',
        color: '#fff',
        borderRadius: '12px',
        fontSize: '14px',
      },
    });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setDropdownOpen(false);
    toast("Hesabdan çıxıldı", {
      icon: '👋',
      position: "top-right",
    });
  };

  return (
    <>
      <Toaster />

      <header className="bg-white pt-4 pb-3 border-b border-gray-100 relative">
        <div className="max-w-[1280px] mx-auto px-4 flex items-center justify-between gap-6">
          
          {/* Logo */}
          <a href="/" className="flex items-center shrink-0">
            <img 
              src="public/iticket-logo.png" 
              alt="iTicket.az" 
              className="h-13 w-auto object-contain" 
            />
          </a>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-[540px]">
            <FontAwesomeIcon 
              icon={faMagnifyingGlass} 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" 
            />
            <input
              type="text"
              placeholder="Tədbirləri, məkanları və artistləri axtarın"
              className="w-full py-2 pl-11 pr-4 bg-white border border-gray-200 rounded-full text-[13px] text-gray-700 outline-none focus:border-gray-300 transition placeholder:text-gray-400"
            />
          </div>

          {/* Sağ tərəf ikonlar */}
          <div className="flex items-center gap-6 text-gray-800 shrink-0">
            
            <button className="hover:text-black transition flex items-center cursor-pointer">
              <FontAwesomeIcon icon={faMoon} className="text-xl" />
            </button>

            <button className="flex items-center justify-center w-5 h-5 rounded-full overflow-hidden shrink-0 cursor-pointer">
              <img 
                src="https://flagcdn.com/w40/az.png" 
                alt="AZ" 
                className="w-full h-full object-cover"
              />
            </button>

            {/* Zəng İkonu (İçi boş / outline) */}
            <button className="hover:text-black transition flex items-center cursor-pointer">
              <FontAwesomeIcon icon={faBell} className="text-xl" />
            </button>

            {/* Səbət İkonu */}
            <button className="hover:text-black transition flex items-center text-gray-800 cursor-pointer">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth="1.6" 
                stroke="currentColor" 
                className="w-5 h-5"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" 
                />
              </svg>
            </button>

            {/* Profil və ya Daxil Ol */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 font-normal text-xs text-gray-800 hover:text-black transition cursor-pointer"
                >
                  <FontAwesomeIcon icon={faUser} className="text-base" />
                  <span className="text-[13px] font-medium">Profil</span>
                </button>

                {/* Dropdown Menyu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-gray-700 text-sm">
                    <a href="#tickets" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faTicket} className="text-gray-400 w-4" /> Biletlər
                    </a>
                    <a href="#transfers" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faRightLeft} className="text-gray-400 w-4" /> Transferlər
                    </a>
                    <a href="#orders" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faFileLines} className="text-gray-400 w-4" /> Sifarişlər
                    </a>
                    <a href="#settings" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faUser} className="text-gray-400 w-4" /> Hesab məlumatları
                    </a>
                    <a href="#wishlist" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faHeart} className="text-gray-400 w-4" /> Sevimlilər
                    </a>
                    <a href="#wallet" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faWallet} className="text-gray-400 w-4" /> Cüzdan
                    </a>
                    <a href="#gift" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faGift} className="text-gray-400 w-4" /> iGift hədiyyə kartı
                    </a>
                    <a href="#password" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faLock} className="text-gray-400 w-4" /> Şifrəni dəyiş
                    </a>
                    <a href="#notifications" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faGear} className="text-gray-400 w-4" /> Bildiriş ayarları
                    </a>
                    <a href="#returns" className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition border-b border-gray-100 pb-3">
                      <FontAwesomeIcon icon={faRotateRight} className="text-gray-400 w-4" /> Qaytarma sorğuları
                    </a>
                    <a href="#faq" className="flex items-center gap-3 px-4 pt-3 pb-2.5 hover:bg-gray-50 transition">
                      <FontAwesomeIcon icon={faCircleQuestion} className="text-gray-400 w-4" /> Ən çox verilən suallar
                    </a>
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 text-red-600 transition text-left cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faRightFromBracket} className="w-4 text-red-600" /> Çıxış
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 font-normal text-xs text-gray-800 hover:text-black transition cursor-pointer"
              >
                <FontAwesomeIcon icon={faUser} className="text-base" />
                <span className="text-[13px] font-medium">Daxil Ol</span>
              </button>
            )}

          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
};

export default Header;