/** SERVICES & PRICING — SAMPLE PRICES AND DURATIONS.
 *  Replace price / duration values with actual business rates.
 *  Images can be swapped with the salon's own photography.
 */
const img = {
  haircut: 'https://images.unsplash.com/photo-1672761431773-a4d77e8ca1d7?q=80&w=900&auto=format&fit=crop',
  beard: 'https://images.unsplash.com/photo-1791650669545-940b7d3bbe6f?q=80&w=900&auto=format&fit=crop',
  spa: 'https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad?q=80&w=900&auto=format&fit=crop',
  additional: 'https://images.unsplash.com/photo-1651833711192-6eaf66d7c1c8?q=80&w=900&auto=format&fit=crop',
  styling: 'https://images.unsplash.com/photo-1630355520404-ef5da6b0482b?q=80&w=900&auto=format&fit=crop',
  wash: 'https://images.unsplash.com/photo-1790009419857-51fa0a2d9354?q=80&w=900&auto=format&fit=crop',
};

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'haircut', label: 'Haircut Services' },
  { id: 'beard', label: 'Beard Services' },
  { id: 'spa', label: 'Spa & Skincare' },
  { id: 'additional', label: 'Additional' },
];

export const SERVICES = [
  { id: 's1',  name: 'Classic Haircut',        category: 'haircut',    description: 'A timeless, precisely tailored cut finished with a styling rinse.', price: '₹199', duration: '30 min', image: img.haircut },
  { id: 's2',  name: 'Premium Haircut',        category: 'haircut',    description: 'Consultation, precision cut, wash and signature finish.',          price: '₹399', duration: '45 min', image: img.styling },
  { id: 's3',  name: 'Hair Styling',           category: 'haircut',    description: 'Occasion-ready styling shaped by expert hands.',                    price: '₹299', duration: '30 min', image: img.additional },
  { id: 's4',  name: 'Hair Wash',              category: 'haircut',    description: 'Deep-cleansing wash with a relaxing scalp rinse.',                  price: '₹99',  duration: '20 min', image: img.wash },
  { id: 's5',  name: 'Kids Haircut',           category: 'haircut',    description: 'Gentle, patient cuts for our youngest guests.',                     price: '₹149', duration: '25 min', image: img.haircut },
  { id: 's6',  name: 'Beard Trim',             category: 'beard',      description: 'Sharp lines and even length, shaped to your face.',                 price: '₹99',  duration: '20 min', image: img.beard },
  { id: 's7',  name: 'Beard Styling',          category: 'beard',      description: 'Full beard grooming with oils and a styled finish.',                price: '₹199', duration: '30 min', image: img.styling },
  { id: 's8',  name: 'Clean Shave',            category: 'beard',      description: 'Classic hot-towel shave with a soothing after-balm.',               price: '₹149', duration: '25 min', image: img.beard },
  { id: 's9',  name: 'Premium Beard Grooming', category: 'beard',      description: 'Complete beard ritual — trim, sculpt, treatment and style.',        price: '₹299', duration: '40 min', image: img.additional },
  { id: 's10', name: 'Facial',                 category: 'spa',        description: 'Deep-cleansing facial for refreshed, healthy skin.',                price: '₹499', duration: '45 min', image: img.spa },
  { id: 's11', name: 'Clean-up',               category: 'spa',        description: 'Quick skin refresh — exfoliation, steam and hydration.',            price: '₹249', duration: '30 min', image: img.spa },
  { id: 's12', name: 'Head Massage',           category: 'spa',        description: 'Therapeutic head and scalp massage to melt away tension.',          price: '₹299', duration: '30 min', image: img.wash },
  { id: 's13', name: 'Hair Spa',               category: 'spa',        description: 'Nourishing treatment that restores softness and shine.',            price: '₹599', duration: '60 min', image: img.spa },
  { id: 's14', name: 'Skin Care',              category: 'spa',        description: 'Tailored skincare session for your skin type.',                     price: '₹449', duration: '50 min', image: img.spa },
  { id: 's15', name: 'Hair Colouring',         category: 'additional', description: 'Rich, even colour — from natural coverage to bold tones.',          price: '₹599', duration: '60 min', image: img.additional },
  { id: 's16', name: 'Hair Treatments',        category: 'additional', description: 'Repair and strengthening rituals for damaged hair.',                price: '₹799', duration: '75 min', image: img.wash },
  { id: 's17', name: 'Special Grooming Packages', category: 'additional', description: 'Curated haircut + beard + spa combinations at value pricing.',   price: '₹999', duration: '90 min', image: img.styling },
];
