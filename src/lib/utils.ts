import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const rawPhone = process.env.NEXT_PUBLIC_PHONE || "+91-9703773044";
const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP || "919703773044";
const normalizedWhatsappDigits = (() => {
  const digits = rawWhatsapp.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits || "919703773044";
})();

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "Gazette360 – Gazette Publication Services",
  shortName: "Gazette360",
  unit: "A Unit of Vakil360",
  tagline: "Your Name. Your Identity. Guided by Legal Professionals.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.gazettepublicationservices.com",
  websiteDisplay: "www.gazettepublicationservices.com",
  phone: rawPhone,
  whatsapp: normalizedWhatsappDigits,
  whatsappDisplay: "+91-9703773044",
  email: process.env.NEXT_PUBLIC_EMAIL || "inquiry@gazettepublicationservices.com",
  officeAddress: {
    title: "Office Address (New Delhi)",
    contactPerson: "Advocate Shaik Mohammad Shafi",
    lines: [
      "Chamber No. 619,",
      "Gate No. 7, Patiala House Court,",
      "New Delhi – 110001.",
    ],
    full: "Advocate Shaik Mohammad Shafi, Chamber No. 619, Gate No. 7, Patiala House Court, New Delhi – 110001.",
  },
  hyderabadAddress: {
    title: "Hyderabad Address",
    contactPerson: "Advocate Shaik Mohammad Shafi",
    lines: [
      "#5-9-13/26, Shop No. 26,",
      "Ground Floor, Taramandal Complex,",
      "Khairtabad, Saifabad,",
      "Hyderabad, Telangana – 500004, India.",
    ],
    full: "Advocate Shaik Mohammad Shafi, #5-9-13/26, Shop No. 26, Ground Floor, Taramandal Complex, Khairtabad, Saifabad, Hyderabad, Telangana – 500004, India.",
  },
};

export function telUrl(phone: string = siteConfig.phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
