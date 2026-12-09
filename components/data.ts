export const NAV = [
  { id: "home", label: "Home" },
  { id: "offerings", label: "Offerings" },
  { id: "practice", label: "Practice" },
  { id: "retreat", label: "Retreat" },
  { id: "connect", label: "Connect" },
];

export const WHATSAPP = "https://api.whatsapp.com/send?phone=6282247675881";
export const EMAIL = "mailto:support@batinwellness.com";
export const INSTAGRAM = "https://www.instagram.com/batinwellness";
export const FACEBOOK = "https://web.facebook.com/profile.php?id=61585114520972";

export const OFFERS = [
  {
    title: "Yoga Asana",
    img: "/img/asana.webp",
    meta: ["1 – 1.5 hrs", "Private / group"],
    text: "Pranayama, meditation and asana — a gentle yet powerful, functional practice tailored to you.",
    cta: "Book yoga",
  },
  {
    title: "Hypnotherapy",
    img: "/img/sound.webp",
    meta: ["2 – 3 hrs", "In-person / online"],
    text: "Access the subconscious mind to resolve the issue at its root, then integrate it into daily life.",
    cta: "Book hypnotherapy",
  },
  {
    title: "Ruang Cerita",
    img: "/img/hypnotherapy.webp",
    meta: ["Durasi fleksibel", "Bahasa Indonesia"],
    text: "Ruang aman untuk bercerita dengan terapis tersertifikasi Batin Wellness.",
    cta: "Lebih lanjut",
    tag: "INDONESIAN ONLY",
  },
];

export const PRACTICE = {
  Hypnotherapy: {
    steps: [
      { t: "Pre-session", d: "We listen and address the issue together.", img: "/img/candles.webp" },
      { t: "Hypnosis", d: "Access the subconscious mind to solve the issue.", img: "/img/bowls.webp" },
      { t: "Post-session", d: "Highlight key points to integrate into daily life.", img: "/img/blossom-still.webp" },
    ],
  },
  Yoga: {
    steps: [
      { t: "Pranayama", d: "Breathing exercises to settle body and mind.", img: "/img/prayer.webp" },
      { t: "Meditation", d: "Stillness, turned inward.", img: "/img/sakura.webp" },
      { t: "Asana", d: "Yoga poses with a functional approach.", img: "/img/circle.webp" },
    ],
  },
} as const;
