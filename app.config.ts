// Was Schachmatt Ulm anders macht als die Vorgaben im Competitions-Layer
// (github:steffkes/competitions-layer, Branch competitions-template, app.config.ts).
export default defineAppConfig({
  competition: {
    navigation: [
      { to: "/", label: "Startseite" },
      {
        label: "Wettkampf",
        children: [
          { to: "/wettkampf/konzept", label: "Konzept" },
          { to: "/wettkampf/regeln", label: "Regeln" },
          { to: "/wettkampf/impressionen", label: "Impressionen" },
        ],
      },
    ],

    notice: {
      type: "is-info",
      title: "Es wird keine weitere Ausgabe von Schachmatt Ulm geben.",
      text: "Danke für die vergangenen Jahre – an alle Teams, Helferinnen und Helfer und an unsere Partner. Ein ganz besonderes Dankeschön geht an das Maritim Hotel Ulm: Ohne eure Unterstützung wäre dieser Wettkampf gar nicht möglich gewesen.",
    },

    // Lobby-Sprint 2025 (540_Z7B_9874) statt Hero-Bild: Der Hotelturm ist hochkant und passt nicht ins Querformat
    og: {
      imageAlt:
        "Zwei Feuerwehrleute in roter Einsatzkleidung sprinten durch die Lobby des Maritim Hotels, unten links das Logo von Schachmatt Ulm",
    },

    partners: [
      {
        name: "Denzel",
        url: "https://www.denzel-fireequipment.de",
        logo: "/partner/denzel.svg",
        size: "is-4",
      },
      {
        name: "pro aurum Ulm",
        url: "https://www.proaurum.de/unternehmen/standorte/ulm/",
        logo: "/partner/pro-aurum.svg",
        size: "is-4",
        class: "reduced",
      },
      {
        name: "Maritim Hotel Ulm",
        url: "https://www.maritim.de/de/hotels/deutschland/hotel-ulm",
        logo: "/partner/maritim.svg",
        size: "is-4",
        class: "reduced",
      },
      {
        name: "Dietenbronner",
        url: "https://dietenbronner.de/",
        logo: "/partner/dietenbronner.svg",
        size: "is-4",
      },
      {
        name: "Fruchthof Nagel",
        url: "https://www.fruchthof.de",
        logo: "/partner/fruchthof-nagel.png",
        size: "is-4",
      },
      {
        name: "Subway Neu-Ulm",
        url: "https://restaurants.subway.com/de/deutschland/by/neu-ulm",
        logo: "/partner/subway.svg",
        size: "is-4",
      },
    ],
  },
});
