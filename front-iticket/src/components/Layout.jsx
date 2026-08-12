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
      {/* Yuxarı Naviqasiya (yalnız BİR dəfə burada render olunur) */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        user={user}
        onLoginSuccess={onLoginSuccess}
        onLogout={onLogout}
      />

      {/* Kateqoriya menyusu profil səhifələrində gizlədilir */}
      {!isProfile && (
        <CategoryBar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      )}

      {/* Səhifə Məzmunu */}
      {children}
    </div>
  );
};

export default Layout;
