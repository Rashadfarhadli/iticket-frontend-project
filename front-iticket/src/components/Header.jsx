import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faMoon, faBell, faUser } from '@fortawesome/free-regular-svg-icons';

const Header = () => {
  return (
    <header className="bg-white pt-4 pb-3 border-b border-gray-100">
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
          
          {/* Moon */}
          <button className="hover:text-black transition flex items-center">
            <FontAwesomeIcon icon={faMoon} className="text-xl" />
          </button>

          {/* Bayraq */}
          <button className="flex items-center justify-center w-5 h-5 rounded-full overflow-hidden shrink-0">
            <img 
              src="https://flagcdn.com/w40/az.png" 
              alt="AZ" 
              className="w-full h-full object-cover"
            />
          </button>

          {/* Bell */}
          <button className="hover:text-black transition flex items-center">
            <FontAwesomeIcon icon={faBell} className="text-xl" />
          </button>

          {/* İÇİ BOŞ SƏBƏT İKONU (Outline Shopping Cart) */}
          <button className="hover:text-black transition flex items-center text-gray-800">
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

          {/* Profil */}
          <button className="flex items-center gap-2 font-normal text-xs text-gray-800 hover:text-black transition">
            <FontAwesomeIcon icon={faUser} className="text-base" />
            <span className="text-[13px] font-medium">Profil</span>
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;