import React from 'react';
import Header from './Header';
import CategoryBar from './CategoryBar';

const Layout = ({ children, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory }) => {
  return (
    <div className="min-h-screen text-gray-900 font-sans">
      {/* Yuxarı Naviqasiya */}
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <CategoryBar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      
      {/* Səhifə Məzmunu */}
      {children}
    </div>
  );
};

export default Layout;