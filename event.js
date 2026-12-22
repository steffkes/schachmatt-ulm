export const event = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  url: "https://www.schachmatt-ulm.de",
  name: "Schachmatt Ulm",
  description: "Feuerwehr-Treppenlauf im K.O.-System",
  startDate: "2026-02-01",
  endDate: "2026-02-01",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  organizer: {
    "@type": "Person",
    name: "Stefan Matheis",
    email: "mailto:stefan.matheis@schachmatt-ulm.de",
    telephone: "+49 160 970 48 114",
  },
  location: {
    "@type": "Place",
    name: "Maritim Hotel Ulm",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Basteistraße 40",
      postalCode: "89073",
      addressLocality: "Ulm",
      addressRegion: "BW",
      addressCountry: "DE",
    },
  },
  image: ["https://www.schachmatt-ulm.de/og.jpg"],
};

// Zeile für den Teilen-Titel, gehört nicht zu schema.org
export const subline = event.location.name;
