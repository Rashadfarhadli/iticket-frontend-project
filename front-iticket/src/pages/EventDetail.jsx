import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faChevronRight, faTicket } from '@fortawesome/free-solid-svg-icons';
import { faHeart, faClock, faUser } from '@fortawesome/free-regular-svg-icons';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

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
      <div className="max-w-[1280px] mx-auto px-4">
        


        {/* İTİCKET BANER KONTEYNERİ */}
        <div className="relative w-full rounded-[32px] overflow-hidden h-[520px] bg-[#121316] shadow-xl flex">
          
          {/* Əsas afişa şəkli */}
          <div className="absolute inset-0 z-0">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-full object-cover object-center filter brightness-90"
            />
            
          </div>

          {/* Sol tərəfdəki mətn və elementlər */}
          <div className="relative z-20 flex flex-col justify-end p-12 max-w-xl text-white">
            <h1 className="text-4xl font-extrabold tracking-tight mb-3 drop-shadow-lg">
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
              <button className="bg-[#ffd500] hover:bg-[#f3cc00] text-gray-900 font-bold px-23 py-3.5 rounded-full text-sm transition shadow-lg cursor-pointer tracking-normal">
                Bilet al
              </button>
            </div>
          </div>

          {/* Sağ Yuxarı İkonlar: Ürək və Paylaşım */}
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

        {/* AŞAĞI HİSSƏ: SEANSLAR VƏ TARİX KARTLARI */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Seanslar</h2>
            <span className="text-xs font-bold text-gray-500 hover:text-black cursor-pointer flex items-center gap-1">
              Hamısı <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
            </span>
          </div>

          {/* Sessiya Kartları */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            
            {/* Aktiv / Seçilmiş Kart */}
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

            {/* Digər Normal Kartlar */}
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

      </div>
    </div>
  );
};

export default EventDetail;