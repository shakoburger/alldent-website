import {
  Users,
  Stethoscope,
  Sparkles,
  Smile,
  Sun,
  Wrench,
  Crown,
  Layers,
  Activity,
  CircleDot,
  Siren,
  AlignHorizontalDistributeCenter,
  Baby,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: typeof Users;
};

export const SERVICES: Service[] = [
  {
    slug: "family-dentistry",
    title: "Family Dentistry",
    short: "Comprehensive care for every age and stage.",
    description:
      "From your child's first visit to senior dental care, we provide a comfortable, consistent dental home for the whole family.",
    icon: Users,
  },
  {
    slug: "dental-exams",
    title: "Dental Exams",
    short: "Thorough check-ups built on prevention.",
    description:
      "Comprehensive exams with digital imaging to detect issues early and keep your smile on track for the long term.",
    icon: Stethoscope,
  },
  {
    slug: "dental-cleanings",
    title: "Dental Cleanings",
    short: "Gentle hygiene that leaves teeth smooth and bright.",
    description:
      "Professional cleanings remove plaque and tartar, freshen breath, and protect against gum disease.",
    icon: Sparkles,
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    short: "Refined, natural-looking smile design.",
    description:
      "Veneers, bonding, and smile makeovers tailored to your face, personality, and lifestyle.",
    icon: Smile,
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    short: "Professional whitening for a luminous smile.",
    description:
      "Safe, dentist-supervised whitening — in-office or with custom take-home trays — for noticeably brighter teeth.",
    icon: Sun,
  },
  {
    slug: "dental-fillings",
    title: "Dental Fillings",
    short: "Tooth-coloured fillings that blend seamlessly.",
    description:
      "Modern composite fillings restore decayed teeth while preserving strength and natural appearance.",
    icon: Wrench,
  },
  {
    slug: "crowns",
    title: "Crowns",
    short: "Strong, beautifully crafted restorations.",
    description:
      "Porcelain crowns that protect compromised teeth and restore full chewing function with a lifelike finish.",
    icon: Crown,
  },
  {
    slug: "bridges",
    title: "Bridges",
    short: "Replace missing teeth with confidence.",
    description:
      "Custom bridges close gaps, restore your bite, and bring back the comfort of a complete smile.",
    icon: Layers,
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    short: "Comfortable, modern endodontic care.",
    description:
      "Gentle root canal therapy that relieves pain and saves your natural tooth — typically in a single visit.",
    icon: Activity,
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    short: "A permanent solution that looks and feels real.",
    description:
      "Titanium implants topped with custom crowns to restore single or multiple teeth for decades to come.",
    icon: CircleDot,
  },
  {
    slug: "emergency-dentistry",
    title: "Emergency Dentistry",
    short: "Same-day care when you need us most.",
    description:
      "Toothaches, broken teeth, lost crowns — we make room for urgent visits and respond quickly to your call.",
    icon: Siren,
  },
  {
    slug: "invisalign",
    title: "Invisalign",
    short: "Discreet aligners for a straighter smile.",
    description:
      "Clear, removable Invisalign aligners gently guide your teeth into place — without metal brackets.",
    icon: AlignHorizontalDistributeCenter,
  },
  {
    slug: "childrens-dentistry",
    title: "Children's Dentistry",
    short: "Gentle, friendly care that builds lifelong habits.",
    description:
      "Kid-focused exams, cleanings, sealants, and education in a calm, encouraging environment.",
    icon: Baby,
  },
];
