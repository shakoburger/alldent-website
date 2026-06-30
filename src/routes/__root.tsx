import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { InfoBar } from "@/components/site/InfoBar";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-24">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-navy">404</h1>
        <h2 className="mt-4 font-display text-2xl text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Please try again or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-input px-5 py-2.5 text-sm font-medium"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ALLDENT Family Dental — Dentist in Mississauga, ON | Dr. Rami Gilada" },
      {
        name: "description",
        content:
          "ALLDENT Family Dental in Mississauga, Ontario — modern family, cosmetic, implant, Invisalign and emergency dentistry led by Dr. Rami Gilada. Book online today.",
      },
      {
        name: "keywords",
        content:
          "dentist Mississauga, family dentist Mississauga, dentist near me Mississauga, ALLDENT, Dr. Rami Gilada, cosmetic dentistry Mississauga, Invisalign Mississauga, dental implants Mississauga, emergency dentist Mississauga, teeth whitening Mississauga, dentist Square One, dentist Port Credit, dentist Streetsville, dentist Erin Mills, dentist Meadowvale, dentist Cooksville, dentist Brampton, dentist Etobicoke, dentist Oakville, dentist Ontario Canada",
      },
      { name: "author", content: "ALLDENT Family Dental" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "googlebot", content: "index, follow" },
      { name: "theme-color", content: "#0B2341" },
      { name: "geo.region", content: "CA-ON" },
      { name: "geo.placename", content: "Mississauga, Ontario, Canada" },
      { name: "geo.position", content: "43.5890;-79.6441" },
      { name: "ICBM", content: "43.5890, -79.6441" },
      { name: "language", content: "en-CA" },
      { httpEquiv: "content-language", content: "en-CA" },
      { property: "og:site_name", content: "ALLDENT Family Dental" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_CA" },
      { property: "og:country-name", content: "Canada" },
      { property: "og:region", content: "Ontario" },
      { property: "og:locality", content: "Mississauga" },
      { property: "og:title", content: "ALLDENT Family Dental — Dentist in Mississauga, Ontario" },
      {
        property: "og:description",
        content:
          "Modern family, cosmetic, implant and emergency dentistry in Mississauga, Ontario, Canada. Personalized care for healthy, beautiful smiles.",
      },
      {
        property: "og:image",
        content: "https://alldent-smile-craft.lovable.app/og-image.jpg",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "ALLDENT Family Dental clinic in Mississauga, Ontario" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ALLDENT Family Dental — Dentist in Mississauga, ON" },
      {
        name: "twitter:description",
        content: "Premium family, cosmetic, and emergency dentistry in Mississauga, Ontario, Canada.",
      },
      {
        name: "twitter:image",
        content: "https://alldent-smile-craft.lovable.app/og-image.jpg",
      },

    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "alternate", hrefLang: "en-CA", href: "https://alldent-smile-craft.lovable.app/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://alldent-smile-craft.lovable.app/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
          "@id": "https://alldent-smile-craft.lovable.app/#dentist",
          name: "ALLDENT Family Dental",
          alternateName: "ALLDENT",
          description:
            "Modern family, cosmetic, implant and emergency dentistry in Mississauga, Ontario led by Dr. Rami Gilada.",
          image: "https://alldent-smile-craft.lovable.app/og-image.jpg",
          logo: "https://alldent-smile-craft.lovable.app/favicon.png",
          url: "https://alldent-smile-craft.lovable.app/",
          telephone: "+1-437-333-3349",
          email: "info@alldent.ca",
          address: {
            "@type": "PostalAddress",
            streetAddress: "0165 Canadian PI #130",
            addressLocality: "Mississauga",
            addressRegion: "ON",
            postalCode: "L5B 4H6",
            addressCountry: "CA",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 43.5890,
            longitude: -79.6441,
          },
          hasMap: "https://www.google.com/maps?q=ALLDENT+Family+Dental+Mississauga",
          areaServed: [
            { "@type": "City", name: "Mississauga", "@id": "https://en.wikipedia.org/wiki/Mississauga" },
            { "@type": "City", name: "Brampton" },
            { "@type": "City", name: "Etobicoke" },
            { "@type": "City", name: "Oakville" },
            { "@type": "City", name: "Milton" },
            { "@type": "AdministrativeArea", name: "Peel Region, Ontario" },
            { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
          ],

          priceRange: "$$",
          currenciesAccepted: "CAD",
          paymentAccepted: "Cash, Credit Card, Debit, Insurance",
          sameAs: [
            "https://www.facebook.com/alldent.ca",
            "https://www.instagram.com/alldent.ca",
          ],
          founder: {
            "@type": "Person",
            name: "Dr. Rami Gilada",
            jobTitle: "Dentist",
          },
          medicalSpecialty: [
            "Dentistry",
            "CosmeticDentistry",
            "Orthodontics",
            "Endodontics",
          ],
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
              opens: "09:00",
              closes: "19:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Friday",
              opens: "09:00",
              closes: "17:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "09:00",
              closes: "15:00",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "ALLDENT Family Dental",
          url: "https://alldent-smile-craft.lovable.app/",
          potentialAction: {
            "@type": "SearchAction",
            target:
              "https://alldent-smile-craft.lovable.app/services?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RouteAnnouncer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <RouteAnnouncer />
      <InfoBar />
      <Header />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
