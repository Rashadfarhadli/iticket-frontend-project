import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const AuthModal = ({ isOpen, onClose, onLoginSuccess }) => {
  // "login" və ya "register" rejimi
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // Form state-ləri
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // Qeydiyyat əməliyyatı
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Mövcud istifadəçiləri yoxlamaq üçün fetch
      const res = await fetch("http://localhost:5000/users");
      const users = await res.json();

      const userExists = users.find((u) => u.email === formData.email);
      if (userExists) {
        setError("Bu e-poçt ilə artıq qeydiyyatdan keçilib!");
        return;
      }

      // Yeni istifadəçini db.json-a yazmaq
      const newUser = {
        name: formData.name,
        surname: formData.surname,
        phone: "+994" + formData.phone,
        email: formData.email,
        password: formData.password,
      };

      const postRes = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      if (postRes.ok) {
        setSuccessMessage("Qeydiyyat uğurla tamamlandı! Daxil ola bilərsiniz.");
        setTimeout(() => {
          setIsLoginMode(true);
          setSuccessMessage("");
        }, 1500);
      }
    } catch (err) {
      setError("Serverə qoşulmaqda xəta baş verdi (json-server işləkdirmi?)");
    }
  };

  // Login əməliyyatı
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/users");
      const users = await res.json();

      const validUser = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (validUser) {
        onLoginSuccess(validUser);
        onClose();
      } else {
        setError("E-poçt və ya şifrə yanlışdır!");
      }
    } catch (err) {
      setError("Server xətası baş verdi.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 font-['Inter',sans-serif]">
      <div className="bg-white w-full max-w-[460px] rounded-3xl shadow-2xl p-8 relative animate-fadeIn">
        
        {/* Bağlama düyməsi */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition text-lg cursor-pointer"
        >
          <FontAwesomeIcon icon={faTimes} />
        </button>

        {/* Başlıq */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {isLoginMode ? "Daxil ol" : "Qeydiyyat"}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-500 text-sm rounded-xl font-medium">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 bg-green-50 text-green-600 text-sm rounded-xl font-medium">
            {successMessage}
          </div>
        )}

        {/* Form */}
        <form onSubmit={isLoginMode ? handleLogin : handleRegister} className="space-y-4">
          
          {/* Qeydiyyat rejimində Ad və Soyad */}
          {!isLoginMode && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Ad</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Adınızı daxil edin"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-black transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Soyad</label>
                <input
                  type="text"
                  name="surname"
                  required
                  placeholder="Soyadınızı daxil edin"
                  value={formData.surname}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-black transition"
                />
              </div>
            </div>
          )}

          {/* Qeydiyyat rejimində Mobil Nömrə */}
          {!isLoginMode && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Mobil nömrə</label>
              <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden focus-within:border-black transition">
                <div className="flex items-center gap-1.5 px-3 bg-gray-50 border-r border-gray-200 py-3 text-sm font-medium text-gray-700">
                  <span>🇦🇿</span>
                  <span>▼</span>
                  <span className="text-gray-400">|</span>
                </div>
                <span className="pl-3 text-sm text-gray-500">+994</span>
                <input
                  type="text"
                  name="phone"
                  required
                  placeholder="501234567"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-2 py-3 text-sm focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* E-poçt */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">E-poçt</label>
            <input
              type="email"
              name="email"
              required
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-black transition"
            />
          </div>

          {/* Şifrə */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Şifrə</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-black transition pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>
          </div>

          {/* Login üçün əlavə elementlər (Yadda saxla) */}
          {isLoginMode && (
            <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 w-4 h-4 accent-amber-400" />
                <span>Yadda saxla</span>
              </label>
            </div>
          )}

          {/* Təsdiq düyməsi (Sarı rəng) */}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#FFD700] hover:bg-[#f6ce00] text-gray-900 font-bold rounded-xl transition shadow-sm cursor-pointer mt-2"
          >
            {isLoginMode ? "Daxil ol" : "Qeydiyyat"}
          </button>
        </form>

        {/* Və ya xətti */}
        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-xs">və ya</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        {/* Google və Apple vizual düymələri (funksiyasız, sırf logo kimi) */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex items-center justify-center py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.95H1.19v3.15C3.17 21.32 7.23 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.25c-.25-.72-.38-1.49-.38-2.25s.13-1.53.38-2.25V6.6H1.19C.43 8.13 0 9.87 0 12s.43 3.87 1.19 5.4l4.09-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.17 2.68 1.19 6.6l4.09 3.15c.95-2.84 3.6-4.95 6.72-4.95z"/>
            </svg>
          </button>
          <button
            type="button"
            className="flex items-center justify-center py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current text-black" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 5.15c.62-.75 1.04-1.79.93-2.83-.92.04-2.03.62-2.69 1.37-.58.65-1.09 1.71-.95 2.74 1.03.08 2.09-.53 2.71-1.28z"/>
            </svg>
          </button>
        </div>

        {/* Rejim dəyişmə linki (Daxil ol / Qeydiyyat) */}
        <div className="text-center mt-6 text-xs text-gray-500">
          {isLoginMode ? (
            <span>
              Hesabınız yoxdur?{" "}
              <button
                type="button"
                onClick={() => setIsLoginMode(false)}
                className="text-gray-900 font-bold hover:underline cursor-pointer"
              >
                Qeydiyyat
              </button>
            </span>
          ) : (
            <span>
              Hesabınız var?{" "}
              <button
                type="button"
                onClick={() => setIsLoginMode(true)}
                className="text-gray-900 font-bold hover:underline cursor-pointer"
              >
                Daxil ol
              </button>
            </span>
          )}
        </div>

      </div>
    </div>
  );
};

export default AuthModal;