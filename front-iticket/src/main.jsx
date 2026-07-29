import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import EventDetail from './pages/EventDetail.jsx';
import CategoryEvents from './components/CategoryEvents.jsx'; // 1. Kateqoriya komponentini bura import edirik
import Layout from './components/Layout.jsx';
import { useEventFilter } from './hooks/useEventFilter.js';
import './index.css';

const MainApp = () => {
  const filterProps = useEventFilter();

  return (
    <Layout 
      searchQuery={filterProps.searchQuery} 
      setSearchQuery={filterProps.setSearchQuery}
      selectedCategory={filterProps.selectedCategory}
      setSelectedCategory={filterProps.setSelectedCategory}
    >
      <Routes>
        <Route path="/" element={<App filterProps={filterProps} />} />
        
        {/* 2. BURAYA KATEQORIYA ROUTE-UNU ƏLAVƏ EDİRİK */}
        <Route 
          path="/category/:categoryName" 
          element={<CategoryEvents events={filterProps.events} />} 
        />

        <Route path="/event/:id" element={<EventDetail />} />
      </Routes>
    </Layout>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  </React.StrictMode>
);