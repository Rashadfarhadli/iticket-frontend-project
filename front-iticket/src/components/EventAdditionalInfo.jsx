import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChevronDown, 
  faChevronUp, 
  faLocationDot, 
  faPhone, 
  faEnvelope, 
  faArrowUpRightFromSquare 
} from '@fortawesome/free-solid-svg-icons';

// Qaydalar, Məkan və Qalereya Komponenti
const EventAdditionalInfo = ({ event }) => {
  const [showMoreRules, setShowMoreRules] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pt-8 border-t border-gray-100">
      
      {/* SOL TƏRƏF: Qaydalar və Məkan Məlumatları */}
      <div className="lg:col-span-2 space-y-8">
        
        {/* QAYDALAR BÖLMƏSİ */}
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

            {/* "Daha çox" düyməsinə basıldıqda açılan əlavə qaydalar */}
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
            className="flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-black pt-2 cursor-pointer transition mx-auto lg:mx-0"
          >
            <span>{showMoreRules ? 'Daha az' : 'Daha çox'}</span>
            <FontAwesomeIcon icon={showMoreRules ? faChevronUp : faChevronDown} className="text-[10px]" />
          </button>
        </div>

        {/* MƏKAN MƏLUMATLARI BÖLMƏSİ */}
        <div className="space-y-4 pt-4">
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-xl font-extrabold text-gray-900 hover:text-gray-600 transition"
          >
            {event?.venueName || "Baku Crystal Hall"}
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-xs text-gray-400" />
          </a>

          <div className="space-y-2.5 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="text-gray-400 w-4" />
              <span>{event?.address || "Azərbaycan Dövlət Bayrağı Meydanı, Bakı, Azərbaycan"}</span>
            </div>

            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faPhone} className="text-gray-400 w-4" />
              <a href="tel:+994124043152" className="hover:underline">
                {event?.phone || "(+994 12) 404 31 52"}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faEnvelope} className="text-gray-400 w-4" />
              <a href="mailto:info@crystalhall.az" className="hover:underline">
                {event?.email || "info@crystalhall.az"}
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* SAĞ TƏRƏF: Qalereya */}
      <div className="space-y-4">
        <h3 className="text-xl font-extrabold text-gray-900">Qalereya</h3>
        
        <div className="rounded-3xl overflow-hidden shadow-sm bg-gray-100 max-h-[320px]">
          <img 
            src={event?.artistImage || event?.image} 
            alt="Qalereya" 
            className="w-full h-full object-cover object-top hover:scale-105 transition duration-500"
          />
        </div>
      </div>

    </div>
  );
};

export default EventAdditionalInfo;