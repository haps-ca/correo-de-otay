import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://correo-de-otay.vercel.app"
  ),
  title: "Correo de Otay | Dirección Física y Apartados Postales en San Diego (Otay Mesa)",
  description:
    "Tu dirección física real en San Diego a 3 minutos de la Garita de Otay. Recibe paquetes de Amazon, UPS, FedEx, DHL, autopartes, pallets y correspondencia desde $10.50/mes. También seguros de auto para México y EE.UU.",
  keywords: [
    "Correo de Otay",
    "apartado postal San Diego",
    "PO Box Otay Mesa",
    "dirección física en Estados Unidos",
    "recibir paquetes San Diego Tijuana",
    "mailbox rental Otay Mesa 92154",
    "pallets Otay Mesa",
    "autopartes San Diego",
    "seguro auto México Otay",
  ],
  openGraph: {
    title: "Correo de Otay | Tu Dirección Física en San Diego a 3 Min de la Garita",
    description:
      "Apartados postales con dirección física real (sin 'PO Box') desde $10.50/mes. Hasta 10 usuarios por caja, paquetes grandes, pallets y seguros de auto.",
    type: "website",
    locale: "es_MX",
    alternateLocale: ["en_US"],
    siteName: "Correo de Otay",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Correo de Otay",
  description:
    "Renta de apartados postales con dirección física real en San Diego (Otay Mesa), recepción de paquetería, autopartes y pallets, y seguros de auto para México y EE.UU.",
  url: "https://correodeotay.com",
  telephone: "+1-619-661-5954",
  email: "info@correodeotay.com",
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2455 Otay Center Dr, Suite 117",
    addressLocality: "San Diego",
    addressRegion: "CA",
    postalCode: "92154",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "14:00",
    },
  ],
  areaServed: ["San Diego", "Otay Mesa", "Tijuana", "Baja California"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-brand-navy selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
