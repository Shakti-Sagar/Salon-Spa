import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, isConfigured } from '../../config/site-config';

export default function WhatsAppButton() {
  if (!isConfigured(SITE_CONFIG.whatsappNumber)) return null;
  return (
    <a
      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hello Somnath Salon & Spa! I would like to book an appointment.')}`}
      target="_blank" rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[600] w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-2xl wa-pulse hover:scale-110 transition-transform duration-300"
      aria-label="Chat on WhatsApp" data-testid="floating-whatsapp-btn"
    >
      <MessageCircle size={26} />
    </a>
  );
}
