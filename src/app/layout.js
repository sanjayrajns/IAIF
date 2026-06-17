import "./globals.css";

export const metadata = {
  title: "IAIF — Industry-Academia Interaction Forum | Building a Self-Reliant Bharat",
  description:
    "IAIF is a volunteer-driven collective of distinguished professionals bridging the gap between academic curricula and industrial expectations to build an industry-ready, nation-ready workforce for Bharat.",
  keywords: [
    "IAIF",
    "Industry Academia Interaction",
    "Bharat",
    "Education",
    "Skill Development",
    "Hackathon",
    "Ideathon",
    "Faculty Development",
    "Atmanirbhar Bharat",
  ],
  openGraph: {
    title: "IAIF — Industry-Academia Interaction Forum",
    description:
      "A volunteer-driven movement of distinguished professionals transforming Bharat's students into an industry-ready, nation-ready workforce.",
    url: "https://iaif.org",
    siteName: "IAIF",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IAIF — Building the Bridge Between Knowledge & Industry",
    description:
      "A volunteer-driven movement of distinguished professionals transforming Bharat's students into an industry-ready, nation-ready workforce.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              name: "Industry-Academia Interaction Forum (IAIF)",
              url: "https://iaif.org",
              description:
                "A volunteer-driven collective of distinguished professionals bridging the gap between academic curricula and industrial expectations.",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "House of Hiranandani Hebbal, Kodigehalli Main Road",
                addressLocality: "Bengaluru",
                addressRegion: "Karnataka",
                postalCode: "560094",
                addressCountry: "IN",
              },
              sameAs: [],
              foundingLocation: {
                "@type": "Place",
                name: "Bengaluru, India",
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
