import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTicket, faRightLeft, faFileLines, faUser, faHeart, faWallet, 
  faGift, faLock, faGear, faRotateRight, faCircleQuestion, faRightFromBracket 
} from '@fortawesome/free-solid-svg-icons';

export default function Sidebar({ onLogout, user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: "tickets", path: "/profile/tickets", icon: faTicket, text: "Biletlər" },
    { id: "transfers", path: "/profile/transfers", icon: faRightLeft, text: "Transferlər" },
    { id: "orders", path: "/profile/orders", icon: faFileLines, text: "Sifarişlər" },
    { id: "settings", path: "/profile/settings", icon: faUser, text: "Hesab məlumatları" },
    { id: "wishlist", path: "/profile/wishlist", icon: faHeart, text: "Sevimlilər" },
    { id: "wallet", path: "/profile/wallet", icon: faWallet, text: "Cüzdan" },
    { id: "gift", path: "/profile/gift", icon: faGift, text: "iGift hədiyyə kartı" },
    { id: "password", path: "/profile/password", icon: faLock, text: "Şifrəni dəyiş" },
    { id: "notifications", path: "/profile/notifications", icon: faGear, text: "Bildiriş ayarları" },
    { id: "returns", path: "/profile/returns", icon: faRotateRight, text: "Qaytarma sorğuları" },
  ];

  return (
    <div className="w-full lg:w-[300px] bg-white rounded-2xl shadow-sm border border-gray-100 p-4 shrink-0 lg:max-h-[520px] lg:overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full">
      <div className="mb-4 px-3 pt-2">
        <h2 className="font-bold text-gray-900 text-base">{user.name}</h2>
        <p className="text-xs text-gray-400 mt-0.5">{user.email}</p>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <SidebarItem 
              key={item.id} 
              icon={item.icon} 
              text={item.text} 
              active={isActive} 
              onClick={() => navigate(item.path)} 
            />
          );
        })}
      </nav>

      <div className="my-3 border-t border-gray-100" />

      <nav className="space-y-1">
        <SidebarItem 
          icon={faCircleQuestion} 
          text="Ən çox verilən suallar" 
          active={location.pathname === "/profile/faq"} 
          onClick={() => navigate("/profile/faq")} 
        />
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-red-600 hover:bg-red-50 transition cursor-pointer">
          <FontAwesomeIcon icon={faRightFromBracket} className="w-4 text-center text-red-400" />
          <span>Çıxış</span>
        </button>
      </nav>
    </div>
  );
}

function SidebarItem({ icon, text, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${active ? "bg-[#FFD700] text-gray-900 font-semibold shadow-xs" : "text-gray-600 hover:bg-gray-50"}`}>
      <FontAwesomeIcon icon={icon} className={`w-4 text-center ${active ? "text-gray-900" : "text-gray-400"}`} />
      <span>{text}</span>
    </button>
  );
}