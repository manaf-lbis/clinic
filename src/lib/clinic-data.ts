export const CLINIC_WHATSAPP_NUMBER = "919999999999";
export const CLINIC_PHONE_DISPLAY = "+91 99999 99999";
export const CLINIC_PHONE_TEL = "tel:+919999999999";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_WHATSAPP_URL = buildWhatsAppUrl(
  "Hi AuraCare, I would like to book a consultation"
);

export interface TreatmentItem {
  id: string;
  name: string;
  category: "Dental" | "Dermatology";
  description: string;
  badge: string;
  price: string;
  featured?: boolean;
  iconName:
    | "Sparkles"
    | "ShieldCheck"
    | "Smile"
    | "Zap"
    | "Droplets"
    | "HeartPulse";
  whatsappMessage: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: "whitening",
    name: "Laser Teeth Whitening & Smile Design",
    category: "Dental",
    description:
      "Up to 6 shades brighter in one calm, zero-sensitivity session with custom digital shade mapping.",
    badge: "45 Mins • Single Visit",
    price: "From ₹6,500",
    featured: true,
    iconName: "Sparkles",
    whatsappMessage:
      "Hi AuraCare, I would like to book a consultation for Laser Teeth Whitening & Smile Design.",
  },
  {
    id: "root-canal",
    name: "Painless Root Canal & Implants",
    category: "Dental",
    description:
      "Gentle single-sitting rotary care and Swiss-grade titanium implants under micro-magnification.",
    badge: "30 Mins • Single Sitting",
    price: "From ₹4,200",
    iconName: "ShieldCheck",
    whatsappMessage:
      "Hi AuraCare, I would like to enquire about Painless Root Canal & Implants.",
  },
  {
    id: "aligners",
    name: "Clear Aligners & Braces",
    category: "Dental",
    description:
      "Virtually invisible trays mapped with 3D intraoral scanning and flexible 0% monthly EMI.",
    badge: "3D Scan • 0% EMI",
    price: "EMI from ₹3,900/mo",
    iconName: "Smile",
    whatsappMessage:
      "Hi AuraCare, I am interested in Clear Aligners & Braces and would like a consultation.",
  },
  {
    id: "acne-laser",
    name: "Acne, Scar & Pigmentation Laser",
    category: "Dermatology",
    description:
      "US-FDA approved fractional and Q-switched laser protocols for stubborn marks and melasma.",
    badge: "30 Mins • Zero Downtime",
    price: "From ₹3,500",
    featured: true,
    iconName: "Zap",
    whatsappMessage:
      "Hi AuraCare, I would like to book a skin consultation for Acne, Scar & Pigmentation Laser.",
  },
  {
    id: "hydrafacial",
    name: "HydraFacial & Skin Rejuvenation",
    category: "Dermatology",
    description:
      "Medical-grade vortex cleansing, lymphatic drainage, and peptide infusion for instant radiance.",
    badge: "40 Mins • Instant Glow",
    price: "From ₹3,800",
    iconName: "Droplets",
    whatsappMessage:
      "Hi AuraCare, I would like to book a HydraFacial & Skin Rejuvenation session.",
  },
  {
    id: "hair-prp",
    name: "Hair Fall & PRP Therapy",
    category: "Dermatology",
    description:
      "Doctor-led growth-factor restoration using double-spin US-FDA kits to revive follicle density.",
    badge: "45 Mins • US-FDA Kit",
    price: "From ₹4,500",
    iconName: "HeartPulse",
    whatsappMessage:
      "Hi AuraCare, I would like to consult Dr. Meera Nair regarding Hair Fall & PRP Therapy.",
  },
];

export const TRUST_METRICS = [
  {
    value: "12+ Years",
    label: "Clinical Mastery",
  },
  {
    value: "100% Painless",
    label: "Cold-Tip Laser Tech",
  },
  {
    value: "3,200+",
    label: "Verified Patients",
  },
  {
    value: "Same-Day",
    label: "Concierge Slots",
  },
];

export const REVIEWS = [
  {
    name: "Ananya Menon",
    treatment: "Laser Whitening",
    rating: 5,
    quote:
      "Walked straight in at 4:30 PM with zero waiting. Upfront pricing, calm interiors, and zero sensitivity.",
  },
  {
    name: "Karthik Subramanian",
    treatment: "Painless Root Canal",
    rating: 5,
    quote:
      "Completely painless root canal in one sitting. Spotless hygiene and a remarkably calm, unhurried doctor.",
  },
  {
    name: "Riya Joseph",
    treatment: "Acne & Scar Laser",
    rating: 5,
    quote:
      "Visible scar reduction in 3 sessions. Honest medical advice with no pushy upsells—felt like a boutique spa.",
  },
];

export const FAQS = [
  {
    question: "Is the treatment painful?",
    answer:
      "No. Topical numbing gels and cold-tip US-FDA lasers keep both dental and dermatology procedures comfortable and calm.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Yes, reserve your preferred slot via our concierge form or WhatsApp for zero waiting time and a dedicated specialist window.",
  },
  {
    question: "What are the consultation charges?",
    answer:
      "₹400 for a specialist checkup, including a transparent, written treatment estimate before any procedure begins.",
  },
  {
    question: "Are EMI options available?",
    answer:
      "Yes. 0% monthly EMI is available on Clear Aligners, Dental Implants, and multi-session Laser packages.",
  },
];
