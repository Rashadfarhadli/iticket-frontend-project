import React from "react";
import TicketsSection from "./profile/TicketsSection";
import TransfersSection from "./profile/TransfersSection";
import OrdersSection from "./profile/OrdersSection";
import WishlistSection from "./profile/WishlistSection";
import WalletSection from "./profile/WalletSection";
import GiftSection from "./profile/GiftSection";
import PasswordSection from "./profile/PasswordSection";
import NotificationsSection from "./profile/NotificationsSection";
import ReturnsSection from "./profile/ReturnsSection";
import SettingsSection from "./profile/SettingsSection";

// Mövcud (hazırlanmış) bölmələr — qalanları üçün "hazırlanır" mesajı göstərilir
const KNOWN_TABS = [
  "tickets", "transfers", "orders", "wishlist", "wallet",
  "gift", "password", "notifications", "returns", "settings"
];

export default function ProfileContent({
  activeTab,
  subTab,
  setSubTab,
  transferSubTab,
  setTransferSubTab,
  pastTransfersOpen,
  setPastTransfersOpen
}) {
  return (
    <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-8 min-h-[600px] relative">

      {activeTab === "tickets" && (
        <TicketsSection subTab={subTab} setSubTab={setSubTab} />
      )}

      {activeTab === "transfers" && (
        <TransfersSection
          transferSubTab={transferSubTab}
          setTransferSubTab={setTransferSubTab}
          pastTransfersOpen={pastTransfersOpen}
          setPastTransfersOpen={setPastTransfersOpen}
        />
      )}

      {activeTab === "orders" && <OrdersSection />}

      {activeTab === "wishlist" && <WishlistSection />}

      {activeTab === "wallet" && <WalletSection />}

      {activeTab === "gift" && <GiftSection />}

      {activeTab === "password" && <PasswordSection />}

      {activeTab === "notifications" && <NotificationsSection />}

      {activeTab === "returns" && <ReturnsSection />}

      {activeTab === "settings" && <SettingsSection />}

      {/* DİGƏR BÖLMƏLƏR ÜÇÜN */}
      {!KNOWN_TABS.includes(activeTab) && (
        <div className="flex items-center justify-center h-full text-gray-400 text-sm py-20">
          Bu bölmə hələ hazırlanır...
        </div>
      )}
    </div>
  );
}
