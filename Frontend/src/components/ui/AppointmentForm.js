import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle, AlertCircle } from 'lucide-react';
import { SITE_CONFIG, isConfigured } from '../../config/site-config';
import { SERVICES } from '../../data/services';
import { Reveal, SectionHeading } from '../ui/Primitives';

const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];
const today = () => new Date().toISOString().split('T')[0];

export default function AppointmentForm() {
  const [form, setForm] = useState({ name: '', service: SERVICES[0].name, date: '', time: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onSelect = (e) => {
      setForm((f) => ({ ...f, service: e.detail }));
      setErrors((er) => ({ ...er, service: undefined }));
    };
    window.addEventListener('sss:book-service', onSelect);
    return () => window.removeEventListener('sss:book-service', onSelect);
  }, []);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Please enter your name';
    if (!form.service) er.service = 'Please select a service';
    if (!form.date) er.date = 'Please choose a date';
    else if (form.date < today()) er.date = 'Please choose today or a future date';
    if (!form.time) er.time = 'Please choose a time';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    setSent(false);
    if (!validate()) return;
    if (!isConfigured(SITE_CONFIG.whatsappNumber)) {
      setErrors({ whatsapp: 'WhatsApp number is not configured yet — the salon owner can add it in the site configuration.' });
      return;
    }
    const msg = [
      'Hello Somnath Salon & Spa! I would like to request an appointment.',
      '',
      `Name: ${form.name.trim()}`,
      `Service: ${form.service}`,
      `Preferred Date: ${form.date}`,
      `Preferred Time: ${form.time}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
      '',
      'Please confirm my appointment. Thank you!',
    ].filter((l) => l !== null).join('\n');
    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setSent(true);
  };

  return (
    <form className="glass glass-sheen rounded-xl p-6 sm:p-8" onSubmit={submit} noValidate data-testid="appointment-form">
      <h3 className="font-display text-2xl text-[var(--cream)]">Request an Appointment</h3>
      <p className="text-[var(--muted)] text-sm font-light mt-2">
        Fill in your details — we'll open WhatsApp with your request ready to send. The salon confirms every booking personally.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <div className="sm:col-span-2">
          <label htmlFor="af-name" className="block text-[10px] tracking-[0.28em] uppercase text-[var(--gold)] mb-2">Your Name *</label>
          <input id="af-name" className={`field ${errors.name ? 'field-error' : ''}`} placeholder="Full name"
            value={form.name} onChange={set('name')} data-testid="appointment-name-input" />
          {errors.name && <p className="text-xs text-[#d66] mt-1.5" data-testid="appointment-name-error">{errors.name}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="af-service" className="block text-[10px] tracking-[0.28em] uppercase text-[var(--gold)] mb-2">Select Service *</label>
          <select id="af-service" className={`field ${errors.service ? 'field-error' : ''}`} value={form.service} onChange={set('service')} data-testid="appointment-service-select">
            {SERVICES.map((s) => <option key={s.id} value={s.name}>{s.name} · {s.price}</option>)}
          </select>
          {errors.service && <p className="text-xs text-[#d66] mt-1.5">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="af-date" className="block text-[10px] tracking-[0.28em] uppercase text-[var(--gold)] mb-2">Preferred Date *</label>
          <input id="af-date" type="date" min={today()} className={`field ${errors.date ? 'field-error' : ''}`}
            value={form.date} onChange={set('date')} data-testid="appointment-date-input" />
          {errors.date && <p className="text-xs text-[#d66] mt-1.5" data-testid="appointment-date-error">{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="af-time" className="block text-[10px] tracking-[0.28em] uppercase text-[var(--gold)] mb-2">Preferred Time *</label>
          <select id="af-time" className={`field ${errors.time ? 'field-error' : ''}`} value={form.time} onChange={set('time')} data-testid="appointment-time-select">
            <option value="">Choose a time</option>
            {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.time && <p className="text-xs text-[#d66] mt-1.5" data-testid="appointment-time-error">{errors.time}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="af-message" className="block text-[10px] tracking-[0.28em] uppercase text-[var(--gold)] mb-2">Message (optional)</label>
          <textarea id="af-message" rows="3" className="field resize-none" placeholder="Anything we should know?"
            value={form.message} onChange={set('message')} data-testid="appointment-message-input" />
        </div>
      </div>

      {errors.whatsapp && (
        <p className="flex items-start gap-2 text-xs text-[#d6a86b] bg-[rgba(198,164,107,0.08)] border border-[rgba(198,164,107,0.3)] rounded-lg p-3 mt-4" data-testid="appointment-whatsapp-warning">
          <AlertCircle size={15} className="shrink-0 mt-0.5" /> {errors.whatsapp}
        </p>
      )}

      {sent && (
        <p className="text-xs text-[#9ecb9e] bg-[rgba(80,160,90,0.08)] border border-[rgba(120,200,130,0.3)] rounded-lg p-3 mt-4" data-testid="appointment-sent-note">
          Your request is ready in WhatsApp — press send there to complete it. The salon will confirm your slot.
        </p>
      )}

      <button type="submit" className="btn-gold w-full justify-center mt-6" data-testid="appointment-submit-btn">
        <MessageCircle size={16} /> Send via WhatsApp
      </button>
      <p className="text-[11px] text-[#6b6b6b] text-center mt-3">
        Submitting opens WhatsApp with a pre-filled request — it is not an automatic confirmation.
      </p>
    </form>
  );
}
