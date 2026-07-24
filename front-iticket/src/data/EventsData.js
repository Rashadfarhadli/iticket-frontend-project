export const categories = [
  { id: 1, name: "Bütün tədbirlər", active: true },
  { id: 2, name: "Konsert", active: false },
  { id: 3, name: "Tamaşa", active: false },
  { id: 4, name: "Uşaqlar", active: false },
  { id: 5, name: "Dream Fest 2026", active: false },
  { id: 6, name: "İdman", active: false },
  { id: 7, name: "Maize Beach", active: false },
  { id: 8, name: "Hayal Kahvesi", active: false },
  { id: 9, name: "GabalaFest", active: false },
  { id: 10, name: "Muzey", active: false },
  { id: 11, name: "Sərgilər", active: false },
  { id: 12, name: "Sirk", active: false },
  { id: 13, name: "Film", active: false },
  { id: 14, name: "Turizm", active: false },
];

export const slides = [
  {
    id: 1,
    title: "Calvin Harris",
    date: "24 sentyabr 2026",
    location: "Baku Crystal Hall",
    price: "250 ₼",
    image: "https://cdn.iticket.az/cdn-cgi/image/width=1536,height=864,quality=75,format=auto/event_category/hero_slider_photo/tWiFwEeTHiCWnNOKyUNRTAgDM1Q1vnls.png"
  },
  {
    id: 2,
    title: "Katy Perry Live",
    date: "12 oktyabr 2026",
    location: "Heydər Əliyev Sarayı",
    price: "180 ₼",
    image: "https://cdn.iticket.az/cdn-cgi/image/width=1536,height=864,quality=75,format=auto/event/hero_slider_photo/QTrupLOpHjnjY4oyOgBHBahmDz5K1K6r.png"
  },
  {
    id: 3,
    title: "Dream Fest 2026",
    date: "15 avqust 2026",
    location: "Sea Breeze Resort",
    price: "100 ₼",
    image: "https://cdn.iticket.az/cdn-cgi/image/width=1280,height=720,quality=75,format=auto/event/hero_slider_photo/alWO01SWAahGiJCHsNeoPo4cZL8F5Rnf.png"
  },
    {
    id: 1,
    title: "Formula 1 Azerbaijan Grand Prix 2026",
    date: "13-15 Sentyabr",
    location: "Bakı Şəhər Halqası",
    price: "120 ₼-dən",
    video: "https://www.pexels.com/video/high-speed-race-cars-rounding-the-track-36545558/", 
  },
];



// Dinamik olaraq çoxlu tarix generasiya edən funksiya
export const generateCalendarDays = (count = 60) => {
  const dayNames = ["b.", "b.ə.", "ç.ə.", "ç.", "c.ə.", "c.", "ş."];
  const days = [];
  const today = new Date(2026, 6, 23); // 23 İyul 2026-dan başlayaraq

  for (let i = 0; i < count; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);

    const dayOfWeek = nextDate.getDay();
    const isRed = dayOfWeek === 0 || dayOfWeek === 6; // Şənbə və Baza günləri qırmızı

    days.push({
      day: dayNames[dayOfWeek],
      date: nextDate.getDate().toString(),
      isRed: isRed,
    });
  }
  return days;
};