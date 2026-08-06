const CURRENT_YEAR = new Date().getFullYear();

const WHATSAPP_NUMBER = "62895392154102";
const appName = process.env.NEXT_PUBLIC_APP_NAME || 'Bisavel';

export const APP_CONFIG = {
  name: appName,

  shortName: appName,

  url: "https://tanyaainn.com",

  email: "tanyaainn@gmail.com",

  description: "Tanyain membantu mahasiswa Indonesia menyelesaikan skripsi, tugas kuliah, project IT, editing video, desain grafis, dan berbagai kebutuhan akademik dengan pendampingan profesional.",

  wa_number: WHATSAPP_NUMBER,

  wa_url: `https://wa.me/${WHATSAPP_NUMBER}`,

  instagram_url: "https://www.instagram.com/tanyain__/",

  linkedin_url: "https://www.linkedin.com/company/tanyain/",

  tiktok_url: "https://www.tiktok.com/@tanyain_",

  threads_url: "https://www.threads.com/@tanyain__?hl=id",

  address: "Kecamatan Setu, Kota Tangerang Selatan, Banten 15315, Indonesia",

  logo: "/logo-tanyain.png",

  cover: "/cover-tanyain.png",

  phone: `+${WHATSAPP_NUMBER}`,

  logoAlt: "Logo Tanyain",

  copyright: `© ${CURRENT_YEAR} Tanyain. Seluruh hak cipta dilindungi.`,

  founding_date: "2025"
};