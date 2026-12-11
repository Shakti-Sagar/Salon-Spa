import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Logo } from '../ui/Primitives';
import { scrollToSection } from '../../utils/scroll';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (id) => { setOpen(false); setTimeout(() => scrollToSection(id), open ? 150 : 0); };

  return (
    <React.Fragment>
      <header
        className={`fixed top-0 inset-x-0 z-[500] transition-all duration-500 ${scrolled ? 'bg-[rgba(8,8,8,0.78)] backdrop-blur-xl border-b border-[rgba(198,164,107,0.14)] py-3' : 'bg-transparent py-5'}`}
        data-testid="navbar"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <button onClick={() => go('home')} aria-label="Somnath Salon & Spa — home" data-testid="nav-logo-btn">
            <Logo small />
          </button>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                data-testid={`nav-link-${l.id}`}
                className="text-[11px] tracking-[0.28em] uppercase text-[var(--muted)] hover:text-[var(--gold)] transition-colors font-body relative group"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-[var(--gold)] transition-all duration-400 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="btn-gold !py-2.5 !px-6 nav-book" data-testid="nav-book-btn" onClick={() => go('contact')}>
              Book Appointment
            </button>
            <button
              className="lg:hidden text-[var(--cream)] p-2" aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open} data-testid="nav-hamburger-btn" onClick={() => setOpen(!open)}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[490] bg-[rgba(8,8,8,0.97)] backdrop-blur-2xl flex flex-col items-center justify-center gap-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            data-testid="mobile-menu"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                onClick={() => go(l.id)}
                data-testid={`mobile-link-${l.id}`}
                className="font-display text-3xl py-2.5 text-[var(--cream)] hover:text-[var(--gold)] transition-colors"
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {l.label}
              </motion.button>
            ))}
            <motion.button
              className="btn-gold mt-6" data-testid="mobile-book-btn" onClick={() => go('contact')}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }}
            >
              Book Appointment
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </React.Fragment>
  );
}
