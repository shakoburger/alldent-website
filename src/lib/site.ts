export const SITE = {
  name: "ALLDENT Family Dental",
  shortName: "ALLDENT",
  phone: "+1 (437) 333-3349",
  phoneHref: "tel:+14373333349",
  whatsappNumber: "14373333349",
  email: "info@alldent.ca",
  address: "0165 Canadian PI #130, Mississauga, ON L5B 4H6",
  fullAddress: "0165 Canadian PI #130, Mississauga, ON L5B 4H6, Canada",
  social: {
    facebook: "https://www.facebook.com/alldentfamilydental",
    instagram: "https://www.instagram.com/alldentfamilydental",
  },
  hours: [
    { day: "Monday", time: "9:00 AM – 7:00 PM" },
    { day: "Tuesday", time: "9:00 AM – 7:00 PM" },
    { day: "Wednesday", time: "9:00 AM – 7:00 PM" },
    { day: "Thursday", time: "9:00 AM – 7:00 PM" },
    { day: "Friday", time: "9:00 AM – 5:00 PM" },
    { day: "Saturday", time: "9:00 AM – 3:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  mapEmbed:
    "https://www.google.com/maps?q=0165+Canadian+PI+%23130,+Mississauga,+ON+L5B+4H6&output=embed",
} as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/dr-rami", label: "Meet Dr. Rami" },
  { to: "/gallery", label: "Gallery" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;
