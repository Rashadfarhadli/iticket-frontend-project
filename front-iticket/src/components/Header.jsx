import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  faMoon,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import { faBell } from '@fortawesome/free-regular-svg-icons';
import { Toaster } from 'react-hot-toast';
import AuthModal from '../../src/auth/AuthModal';

// Profil dropdown menyusu — hər elementin öz yolu var
const profileMenu = [
  { path: "/profile/tickets", icon: faTicket, text: "Biletlər" },
  { path: "/profile/transfers", icon: faRightLeft, text: "Transferlər" },
  { path: "/profile/orders", icon: faFileLines, text: "Sifarişlər" },
  { path: "/profile/settings", icon: faUser, text: "Hesab məlumatları" },
  { path: "/profile/wishlist", icon: faHeart, text: "Sevimlilər" },
  { path: "/profile/wallet", icon: faWallet, text: "Cüzdan" },
  { path: "/profile/gift", icon: faGift, text: "iGift hədiyyə kartı" },
  { path: "/profile/password", icon: faLock, text: "Şifrəni dəyiş" },
  { path: "/profile/notifications", icon: faGear, text: "Bildiriş ayarları" },
  { path: "/profile/returns", icon: faRotateRight, text: "Qaytarma sorğuları" },
];

const Header = ({ user, onLoginSuccess, onLogout }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false); // Səbət modalı üçün state
  // Dark mode — <html>-ə "dark" class-ı əlavə/silir (index.html-dəki script ilkin dəyəri qoyur)
  const [isDark, setIsDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  );
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const goTo = (path) => {
    navigate(path);
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    setDropdownOpen(false);
    onLogout();
  };

  return (
    <>
      <Toaster />

      <header className="bg-white pt-4 pb-3 border-b border-gray-100 relative">
        <div className="max-w-[1280px] mx-auto px-4 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">

          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="public/iticket-logo.png"
              alt="iTicket.az"
              className="h-10 sm:h-13 w-auto object-contain"
            />
          </Link>

          {/* Search Bar — iticket.az kimi mobil ekranda gizlədilir */}
          <div className="relative flex-1 max-w-[540px] hidden md:block min-w-0">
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
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 text-gray-800 shrink-0">

            <button
              onClick={() => setIsDark((v) => !v)}
              aria-label="Tema dəyiş"
              className="hover:opacity-70 transition flex items-center cursor-pointer"
            >
              {isDark ? (
                // Dark mode aktivdir → şəkildəki kimi günəş ikonu (light-a keçmək üçün)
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
                    d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                  />
                </svg>
              ) : (
                <FontAwesomeIcon icon={faMoon} className="text-xl" />
              )}
            </button>

            <button className="flex items-center justify-center w-5 h-5 rounded-full overflow-hidden shrink-0 cursor-pointer">
              <img
                src="https://flagcdn.com/w40/az.png"
                alt="AZ"
                className="w-full h-full object-cover"
              />
            </button>

            <button className="hover:text-black transition flex items-center cursor-pointer">
              <FontAwesomeIcon icon={faBell} className="text-xl" />
            </button>

            {/* Səbət İkonu - Kliklədikdə modal açılır */}
            <button 
              onClick={() => setIsCartModalOpen(true)}
              className="hover:text-black transition flex items-center text-gray-800 cursor-pointer"
            >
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
                  <span className="text-[13px] font-medium hidden sm:inline">Profil</span>
                </button>

                {/* Dropdown Menyu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-gray-700 text-sm">
                    {profileMenu.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => goTo(item.path)}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition text-left cursor-pointer"
                      >
                        <FontAwesomeIcon icon={item.icon} className="text-gray-400 w-4" /> {item.text}
                      </button>
                    ))}

                    <div className="my-2 border-t border-gray-100" />

                    <button
                      onClick={() => goTo("/profile/faq")}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition text-left cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faCircleQuestion} className="text-gray-400 w-4" /> Ən çox verilən suallar
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 text-red-600 transition text-left cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faRightFromBracket} className="w-4 text-red-400" /> Çıxış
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
                <span className="text-[13px] font-medium hidden sm:inline">Daxil Ol</span>
              </button>
            )}

          </div>
        </div>
      </header>

      {/* SƏBƏT MODALI (Genişləndirilmiş ölçü) */}
      {isCartModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-[1100px] h-[85vh] rounded-3xl shadow-2xl overflow-hidden py-16 px-10 relative animate-in fade-in zoom-in duration-200 flex flex-col items-center justify-center text-center">
            
            {/* Bağlamaq (X) düyməsi */}
            <button 
              onClick={() => setIsCartModalOpen(false)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-800 transition cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} className="text-base" />
            </button>

            {/* Bulud İllüstrasiyası */}
            <div className="w-36 h-28 mb-6 flex items-center justify-center text-gray-200 select-none">
              <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path d="M92.5 55H32.5C18.421 55 7 43.579 7 29.5C7 16.082 17.518 5.12 30.82 4.072C36.331 1.583 42.585 0.25 49 0.25C65.568 0.25 79.52 11.455 83.21 26.545C86.136 26.035 89.245 25.75 92.5 25.75C106.307 25.75 117.5 36.943 117.5 50.75C117.5 64.557 106.307 75.75 92.5 75.75H35" stroke="#E5E7EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M60 38C60 55.673 45.673 70 28 70C10.327 70 -4 55.673 -4 38C-4 20.327 10.327 6 28 6C45.673 6 60 20.327 60 38Z" fill="#F3F4F6"/>
                <path d="M96 52C96 64.703 85.703 75 73 75C60.297 75 50 64.703 50 52C50 39.297 60.297 29 73 29C85.703 29 96 39.297 96 52Z" fill="#F3F4F6"/>
                <path d="M112 36C112 45.941 103.941 54 94 54C84.059 54 76 45.941 76 36C76 26.059 84.059 18 94 18C103.941 18 112 26.059 112 36Z" fill="#F3F4F6"/>
              </svg>
            </div>

            {/* Başlıq və Mətn */}
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight">Səbət boşdur</h3>
            <p className="text-xs sm:text-sm text-gray-400 max-w-sm leading-relaxed">
              Hələ heç bir bilet əlavə etməmisiniz. Tədbirlərdən seçin və səbətə əlavə edin.
            </p>

          </div>
        </div>
      )}

      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLoginSuccess={onLoginSuccess}
      />
    </>
  );
};

export default Header;