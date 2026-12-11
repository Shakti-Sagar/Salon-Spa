/** SITE CONFIGURATION — Somnath Salon & Spa
 *  Everything the business owner needs to edit lives here.
 *  Values marked [PLACEHOLDER] must be replaced with real details.
 */
export const SITE_CONFIG = {
  brandName: 'SOMNATH',
  brandSuffix: 'SALON & SPA',
  tagline: 'WHERE STYLE MEETS EXCELLENCE.',

  // ---- CONTACT (all placeholders — replace with real details) ----
  address: '[Shop No. / Building], Sailashree Vihar, Bhubaneswar – 751021, Odisha, India',  // [PLACEHOLDER] — full address
  phone: '+91 12345 67890',            // [PLACEHOLDER] — display number
  phoneRaw: '919876543210',            // [PLACEHOLDER] — digits only, e.g. 919876543210 (enables click-to-call)
  whatsappNumber: '919876543210',      // [PLACEHOLDER] — digits only with country code, e.g. 919876543210
  email: 'hello@somnathsalon.com',
  instagram: 'https://www.instagram.com/somnathsalon_spa_lab?dmpr=eDJnd29xcGx1dW84',                       // [PLACEHOLDER] — full profile URL
  facebook: '',                        // [PLACEHOLDER] — full page URL
  googleReviewUrl: '',                 // [PLACEHOLDER] — Google review link
  mapEmbedUrl: '',                     // [PLACEHOLDER] — Google Maps embed URL (Maps > Share > Embed > src)

  // ---- OPENING HOURS ----
  hours: [
    { days: 'Monday – Wednesday', time: '9:00 AM – 9:00 PM' },
    { days: 'Thursday', time: 'Closed' },
    { days: 'Friday – Sunday', time: '9:00 AM – 9:00 PM' }, 
  ],

  // ---- BUSINESS STATISTICS (sample values — replace with real numbers) ----
  stats: [
    { value: '20+', label: 'Years of Excellence' },
    { value: '5K+', label: 'Happy Clients' },
    { value: '2+', label: 'Expert Stylists' },
    { value: '20+', label: 'Services Offered' },
  ],

  // ---- IMAGERY (swap any URL with your own photography) ----
  heroImage: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2000&auto=format&fit=crop',
  aboutImage: 'https://images.unsplash.com/photo-1536520002442-39764a41e987?q=80&w=1400&auto=format&fit=crop',
  aboutImageAlt: 'Interior of Somnath Salon & Spa with warm pendant lighting',

  seo: {
    title: 'Somnath Salon & Spa | Where Style Meets Excellence',
    description:
      'Somnath Salon & Spa — premium haircuts, beard grooming, spa and skincare services. Professional styling, exceptional care and a touch of luxury. Book your appointment on WhatsApp today.',
  },
};

export const isConfigured = (v) => typeof v === 'string' && v.trim() !== '';
