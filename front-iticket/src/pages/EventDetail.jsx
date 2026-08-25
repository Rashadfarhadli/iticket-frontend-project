import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft, 
  faChevronRight, 
  faTicket, 
  faPlus, 
  faMinus, 
  faExpand,
  faChevronDown,
  faChevronUp,
  faLocationDot,
  faPhone,
  faEnvelope,
  faArrowUpRightFromSquare
} from '@fortawesome/free-solid-svg-icons';
import { faHeart, faClock, faUser } from '@fortawesome/free-regular-svg-icons';
import { faInstagram, faTiktok, faYoutube } from '@fortawesome/free-brands-svg-icons';


import AppBanner from '../components/AppBanner';
import Footer from '../components//Footer';
import venueMapImg from '../../public/stul.png'; 

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Qaydalar bölməsi üçün "Daha çox" toggle state-i
  const [showMoreRules, setShowMoreRules] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:5000/events/${id}`)
      .then(res => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Tədbir tapılmadı:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center py-20 font-semibold text-gray-500 bg-white min-h-screen font-['Inter',sans-serif]">Yüklənir...</div>;
  if (!event) return <div className="text-center py-20 text-red-500 font-semibold bg-white min-h-screen font-['Inter',sans-serif]">Tədbir tapılmadı!</div>;

  return (
    <div className="bg-white min-h-screen py-4 font-['Inter',sans-serif]">
      <div className="max-w-[1280px] mx-auto px-4 space-y-8">
        
        {/* İTİCKET BANER KONTEYNERİ */}
        <div className="relative w-full rounded-[20px] sm:rounded-[32px] overflow-hidden h-[420px] sm:h-[480px] lg:h-[520px] bg-[#121316] shadow-xl flex">
          
          {/* Əsas afişa şəkli */}
          <div className="absolute inset-0 z-0">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-full object-cover object-center filter brightness-90"
            />
          </div>

          {/* Sol tərəfdəki mətn və elementlər */}
          <div className="relative z-20 flex flex-col justify-end p-6 sm:p-8 lg:p-12 max-w-xl text-white">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-3 drop-shadow-lg">
              {event.title}
            </h1>
            <p className="text-sm text-gray-300 font-medium mb-6 drop-shadow">
              {event.date} • <span className="text-white font-semibold">{event.location}</span>
            </p>

            {/* Badges / İkonlar */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10">
                <FontAwesomeIcon icon={faClock} className="text-[10px] text-gray-300" />
                <span>17 Sessiya</span>
              </div>

              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10">
                <FontAwesomeIcon icon={faTicket} className="text-[10px] text-gray-300" />
                <span>{event.price}</span>
              </div>

              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10">
                <FontAwesomeIcon icon={faUser} className="text-[10px] text-gray-300" />
                <span>{event.ageLimit || "3+"}</span>
              </div>
            </div>

            {/* Sarı Bilet Al Düyməsi */}
            <div>
              <button className="bg-[#ffd500] hover:bg-[#f3cc00] text-gray-900 font-bold w-full sm:w-auto px-12 sm:px-20 lg:px-23 py-3.5 rounded-full text-sm transition shadow-lg cursor-pointer tracking-normal">
                Bilet al
              </button>
            </div>
          </div>

          {/* Sağ Yuxarı İkonlar */}
          <div className="absolute top-6 right-6 z-30 flex items-center gap-3">
            <button className="w-12 h-12 rounded-full bg-[#101622] hover:bg-[#182235] flex items-center justify-center transition cursor-pointer shadow-lg border border-white/10">
              <FontAwesomeIcon icon={faHeart} className="text-base text-white" />
            </button>
            
            <button className="w-12 h-12 rounded-full bg-[#101622] hover:bg-[#182235] flex items-center justify-center transition cursor-pointer shadow-lg border border-white/10">
              <svg 
                className="w-5 h-5 text-white" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
              </svg>
            </button>
          </div>

        </div>

        {/* SEANSLAR VƏ TARİX KARTLARI */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Seanslar</h2>
            <span className="text-xs font-bold text-gray-500 hover:text-black cursor-pointer flex items-center gap-1">
              Hamısı <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            <div className="border-2 border-black rounded-2xl p-4 bg-white flex flex-col justify-between cursor-pointer shadow-sm relative">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-900">25</span> 
                  <span className="text-xs font-bold text-gray-600">iyl</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 font-medium">18:00 - 20:00</p>
              </div>
              <div className="flex items-center gap-1.5 mt-4">
                <span className="bg-gray-100 text-gray-800 text-[10px] font-bold px-2.5 py-1 rounded-md">{event.price}</span>
                {event.ageLimit && <span className="bg-gray-100 text-gray-800 text-[10px] font-bold px-2.5 py-1 rounded-md">{event.ageLimit}</span>}
              </div>
            </div>

            <div className="border border-gray-200 rounded-2xl p-4 hover:border-gray-400 transition flex flex-col justify-between cursor-pointer bg-white">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-900">26</span> 
                  <span className="text-xs font-bold text-gray-600">iyl</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 font-medium">18:00 - 20:00</p>
              </div>
              <div className="flex items-center gap-1.5 mt-4">
                <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2.5 py-1 rounded-md">{event.price}</span>
                {event.ageLimit && <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2.5 py-1 rounded-md">{event.ageLimit}</span>}
              </div>
            </div>

            <div className="border border-gray-200 rounded-2xl p-4 hover:border-gray-400 transition flex flex-col justify-between cursor-pointer bg-white">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-900">1</span> 
                  <span className="text-xs font-bold text-gray-600">avq</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 font-medium">17:00 - 19:00</p>
              </div>
              <div className="flex items-center gap-1.5 mt-4">
                <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2.5 py-1 rounded-md">{event.price}</span>
                {event.ageLimit && <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2.5 py-1 rounded-md">{event.ageLimit}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* 1. SƏHNƏ VƏ XƏRİTƏ HİSSƏSİ (VENUE MAP) */}
        <div className="relative w-full bg-[#f3f4f6] rounded-[28px] overflow-hidden p-6 md:p-8 min-h-[480px] flex flex-col justify-between border border-gray-100">
          
          {/* Qiymət Leqendaları */}
          <div className="flex items-center justify-center gap-3 flex-wrap z-10">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400 inline-block" /> 60 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" /> 60 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" /> 85 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" /> 110 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" /> 120 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> 140 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" /> 170 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" /> 210 ₼
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-900 inline-block" /> 240 ₼
            </span>
          </div>

          {/* Səhnə Şəkli */}
          <div className="relative z-0 my-6 flex items-center justify-center">
            <img 
              src={event.venueMap || venueMapImg} 
              alt="Səhnə Xəritəsi" 
              className="max-h-[380px] w-auto object-contain"
            />
          </div>

          {/* Sağ Tərəfdəki Kontrollar */}
          <div className="absolute right-6 top-6 flex flex-col gap-2 z-10">
            <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md text-gray-700 hover:bg-gray-50 transition">
              <FontAwesomeIcon icon={faExpand} className="text-xs" />
            </button>
          </div>

          <div className="absolute right-6 bottom-8 flex flex-col gap-1 bg-white rounded-xl shadow-md p-1 z-10">
            <button className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-lg transition">
              <FontAwesomeIcon icon={faPlus} className="text-xs" />
            </button>
            <div className="w-full h-[1px] bg-gray-200" />
            <button className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-lg transition">
              <FontAwesomeIcon icon={faMinus} className="text-xs" />
            </button>
          </div>

        </div>

        {/* 2. TƏSVİR VƏ İFAÇI BÖLMƏSİ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 pt-4">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-extrabold text-gray-900">Təsvir</h3>
            <div className="text-gray-700 space-y-4 text-sm leading-relaxed font-normal">
              <p className="font-bold text-gray-900 text-base">
                {event.title} möhtəşəm solo konserti ilə ilk dəfə {event.location} səhnəsində!
              </p>
              <p>
                {event.description || "Tarixində müasir musiqi səhnəsinin əsas ifaçılarından biri ilə unudulmaz bir gecədə görüşəcəksiniz. Konsert proqramında milyonlarla dinləyicinin sevgisini qazanan məşhur hitlər, eləcə də yeni mahnılar möhtəşəm işıq, səhnə və vizual şou ilə təqdim olunacaq."}
              </p>
              <p>
                İlin əsas musiqi tədbirlərindən birinin iştirakçısı olmaq və canlı ifanı izləmək fürsətini qaçırmayın.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-extrabold text-gray-900">İfaçı</h3>

            <div className="bg-[#f9fafb] p-5 rounded-3xl border border-gray-100 space-y-5">
              <div className="flex items-center gap-3.5">
                <img 
                  src={event.artistImage || event.image} 
                  alt={event.artistName || "İfaçı"} 
                  className="w-14 h-14 rounded-full object-cover shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-base leading-tight">
                    {event.artistName || "JONY"}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">
                    Müğənni | Pop
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-700 text-base pl-1">
                <a href="#" className="hover:text-black transition">
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
                <a href="#" className="hover:text-black transition">
                  <FontAwesomeIcon icon={faTiktok} />
                </a>
                <a href="#" className="hover:text-black transition">
                  <FontAwesomeIcon icon={faYoutube} />
                </a>
              </div>

              <div className="bg-[#1e1a1d] text-white p-3.5 rounded-2xl flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <img 
                    src={event.artistImage || event.image} 
                    alt="Track cover" 
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div>
                    <span className="text-[10px] text-gray-400 font-medium block">
                      {event.artistName || "JONY"} • Top tracks
                    </span>
                    <h5 className="text-xs font-bold truncate max-w-[130px]">
                      {event.popularTrack || "Камин - EMIN, JONY"}
                    </h5>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="text-xs text-gray-300 hover:text-white transition">
                    ◀◀
                  </button>
                  <button className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-bold text-xs hover:scale-105 transition">
                    ▶
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 3. QAYDALAR, MƏKAN VƏ QALEREYA BÖLMƏSİ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 pt-8 border-t border-gray-100">
          
          {/* Sol Tərəf: Qaydalar və Məkan */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Qaydalar */}
            <div className="space-y-4">
              <h3 className="text-xl font-extrabold text-gray-900">Qaydalar</h3>
              
              <ul className="space-y-3 text-sm text-gray-600 leading-relaxed list-disc pl-5">
                <li>
                  Bu tədbir üçün biletlər QR bilet və ya fiziki bilet formatında əldə edilə bilər. Fiziki biletlər iTicket.AZ satış məntəqələrində təqdim olunur.
                </li>
                <li>
                  QR biletlər tədbir günü aktivləşdirilir. Tədbirə giriş zamanı QR biletdən istifadə etmək üçün iTicket.AZ mobil tətbiqində şəxsi hesabınıza daxil olmağınız tələb olunur.
                </li>
                <li>
                  Bu tədbir üçün alınmış biletlər dəyişdirilmir və geri qaytarılmır.
                </li>
                <li>
                  Biletin nominal dəyərinə əlavə olaraq 10% xidmət haqqı tətbiq olunur.
                </li>

                {/* Toggle aktiv olduqda görünən hissə */}
                {showMoreRules && (
                  <>
                    <li>
                      Tədbirə giriş zamanı bilet yalnız orijinal formatda təqdim edilməlidir. Biletin surəti, fotosəkli, skan edilmiş və ya digər qeyri-rəsmi nüsxələri keçərli sayılmır.
                    </li>
                    <li>
                      Tədbir zalına peşəkar foto və video çəkiliş avadanlıqlarının gətirilməsi qadağandır.
                    </li>
                    <li>
                      Gecikən tamaşaçılar yalnız fasilə zamanı zala daxil ola bilərlər.
                    </li>
                  </>
                )}
              </ul>

              {/* Daha çox / Daha az Düyməsi */}
              <button 
                onClick={() => setShowMoreRules(!showMoreRules)}
                className="flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-black pt-2 cursor-pointer transition"
              >
                <span>{showMoreRules ? 'Daha az' : 'Daha çox'}</span>
                <FontAwesomeIcon icon={showMoreRules ? faChevronUp : faChevronDown} className="text-[10px]" />
              </button>
            </div>

            {/* Məkan Məlumatları */}
            <div className="space-y-4 pt-4">
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-xl font-extrabold text-gray-900 hover:text-gray-600 transition"
              >
                {event.venueName || "Baku Crystal Hall"}
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-xs text-gray-400" />
              </a>

              <div className="space-y-2.5 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faLocationDot} className="text-gray-400 w-4" />
                  <span>{event.address || "Azərbaycan Dövlət Bayrağı Meydanı, Bakı, Azərbaycan"}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faPhone} className="text-gray-400 w-4" />
                  <a href={`tel:${event.phone || "+994124043152"}`} className="hover:underline">
                    {event.phone || "(+994 12) 404 31 52"}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <FontAwesomeIcon icon={faEnvelope} className="text-gray-400 w-4" />
                  <a href={`mailto:${event.email || "info@crystalhall.az"}`} className="hover:underline">
                    {event.email || "info@crystalhall.az"}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Sağ Tərəf: Qalereya */}
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-gray-900">Qalereya</h3>
            
            <div className="rounded-3xl overflow-hidden shadow-sm bg-gray-100 max-h-[320px]">
              <img 
                src={event.artistImage || event.image} 
                alt="Qalereya" 
                className="w-full h-full object-cover object-top hover:scale-105 transition duration-500"
              />
            </div>
          </div>

        </div>

      </div>


          <AppBanner/>


      {/* FOOTER KOMPONENTİ BURADA ƏLAVƏ OLUNDU */}
      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
};

export default EventDetail;