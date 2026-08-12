import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import App from './App.jsx';
import EventDetail from './pages/EventDetail.jsx';
import CategoryEvents from './components/CategoryEvents.jsx';
import Layout from './components/Layout.jsx';
import ProfilePage from './components/ProfilePage.jsx';
import { useEventFilter } from './hooks/useEventFilter.js';
import './index.css';

const MainApp = () => {
  const filterProps = useEventFilter();
  const navigate = useNavigate();

  // İstifadəçi (auth) vəziyyəti burada — tək mənbə (Header + Profil sinxron qalır)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    toast.success("Uğurla daxil olundu!", {
      position: "top-right",
      duration: 3000,
      style: { background: '#333', color: '#fff', borderRadius: '12px', fontSize: '14px' },
    });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    toast("Hesabdan çıxıldı", { icon: '👋', position: "top-right" });
    navigate("/");
  };

  return (
    <Layout
      searchQuery={filterProps.searchQuery}
      setSearchQuery={filterProps.setSearchQuery}
      selectedCategory={filterProps.selectedCategory}
      setSelectedCategory={filterProps.setSelectedCategory}
      user={user}
      onLoginSuccess={handleLoginSuccess}
      onLogout={handleLogout}
    >
      <Routes>
        {/* Ana səhifə */}
        <Route path="/" element={<App filterProps={filterProps} />} />
        <Route path="/home" element={<Navigate to="/" replace />} />

        {/* Kateqoriya və tədbir səhifələri */}
        <Route
          path="/category/:categoryName"
          element={<CategoryEvents events={filterProps.events} />}
        />
        <Route path="/event/:id" element={<EventDetail />} />

        {/* Profil — hər bölmənin öz yolu var: /profile/tickets, /profile/wallet, və s. */}
        <Route path="/profile" element={<Navigate to="/profile/tickets" replace />} />
        <Route
          path="/profile/:tab"
          element={
            user
              ? <ProfilePage user={user} onLogout={handleLogout} />
              : <Navigate to="/" replace />
          }
        />

        {/* Naməlum yollar üçün ana səhifəyə qaytar */}
        <Route path="*" element={<Navigate to="/" replace />} />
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
