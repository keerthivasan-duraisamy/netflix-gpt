// --- Assets ---
import logo from "../assets/logo_rucci.svg";
import hero1 from "../assets/banner-images/Hero_Banner_Desktop.webp";
import hero2 from "../assets/banner-images/HERO_BANNER_2_HORIZONTAL_V3.webp";
import hero3 from "../assets/banner-images/Hero_Banner_3.webp";

export const IMAGES = {
  LOGO: logo,
  FALLBACK: logo,
  HERO_BANNERS: hero1,
  USER_AVATAR: logo,
};

export const BANNER_DATA = [
  { id: 1, src: hero3, alt: "Summer Collection 2024" },
  { id: 2, src: hero2, alt: "Exclusive Holiday Deals" },
  { id: 3, src: hero1, alt: "Exclusive Women Deals" },
];

// --- API Configuration ---
const WATCHMODE_KEY = "lQwRWnZxaIpNeHGrh8bExPDIlH5gTWIwyYXN7LVQ";

export const API_ENDPOINTS = {
  PRODUCTS: "https://dummyjson.com/products",
  RELEASES: `https://api.watchmode.com/releases/?apiKey=${WATCHMODE_KEY}`,
};

export const API_BASE_URLS = {
  DUMMY_JSON: "https://dummyjson.com",
  WATCHMODE: "https://api.watchmode.com",
};
