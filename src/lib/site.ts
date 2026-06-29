export const SITE = {
  name: "ALLDENT Family Dental",
  shortName: "ALLDENT",
  phone: "+1 (437) 333-3349",
  phoneHref: "tel:+14373333349",
  whatsappNumber: "14373333349",
  email: "info@alldent.ca",
  address: "Mississauga, Ontario, Canada",
  fullAddress: "Mississauga, ON, Canada",
  social: {
    facebook: "https://www.facebook.com/alldent.ca",
    instagram: "https://www.instagram.com/alldent.ca",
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
    "https://www.google.com/maps?q=Mississauga,%20Ontario,%20Canada&output=embed",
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
