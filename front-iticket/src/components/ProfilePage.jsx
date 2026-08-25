import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "./Sidebar";
import ProfileContent from "./ProfileContent";
import CategoryBar from "./CategoryBar"; 

export default function ProfilePage({ user, onLogout }) {
  const { tab } = useParams();
  const activeTab = tab || "tickets";

  const [subTab, setSubTab] = useState("upcoming");
  const [transferSubTab, setTransferSubTab] = useState("incoming");
  const [pastTransfersOpen, setPastTransfersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Bütün tədbirlər");

  const currentUser = user || { name: "Rashad Farhadli", email: "farhadlirashad9@gmail.com" };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 flex flex-col items-center">
      <div className="w-full max-w-[1200px]">
        
        
        <CategoryBar 
          selectedCategory={selectedCategory} 
          onSelectCategory={setSelectedCategory} 
        />

      
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start mt-2">
          <Sidebar
            onLogout={onLogout}
            user={currentUser}
          />
          <ProfileContent
            activeTab={activeTab}
            subTab={subTab}
            setSubTab={setSubTab}
            transferSubTab={transferSubTab}
            setTransferSubTab={setTransferSubTab}
            pastTransfersOpen={pastTransfersOpen}
            setPastTransfersOpen={setPastTransfersOpen}
          />
        </div>

      </div>
    </div>
  );
}