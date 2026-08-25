import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import CategoryBar from './CategoryBar';

const Layout = ({
  children,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  user,
  onLoginSuccess,
  onLogout,
}) => {
  const location = useLocation();
  const isProfile = location.pathname.startsWith("/profile");

  return (
    <div className="min-h-screen text-gray-900 font-sans">
    
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        user={user}
        onLoginSuccess={onLoginSuccess}
        onLogout={onLogout}
      />

   
      {!isProfile && (
        <CategoryBar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      )}

    
      {children}
    </div>
  );
};

export default Layout;
