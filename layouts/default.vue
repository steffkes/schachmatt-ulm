<script setup>
// Gerüst, Navigation, Hinweis, Partner und Footer kommen aus dem Competitions-Layer
// (CompetitionsLayout), gefüllt aus app.config.ts und event.js.
// Hier steht nur, was Schachmatt Ulm anders macht: kein Datums-Sticker im Hero,
// der Bildnachweis im Footer, Web-App-Manifest und 96er-Favicon.
const { event, subline } = await useEvent();

// Ohne Datum zeigt der Hero keinen Sticker (es gibt keine weitere Ausgabe).
// In event.js bleibt es stehen, schema.org verlangt es.
const { startDate, endDate, ...heroEvent } = event;

useHead({
  script: [
    {
      src: "/pl/script.js",
      "data-api": "/pl/event",
      "data-domain": "schachmatt-ulm.de",
      defer: true,
    },
  ],
  link: [
    {
      rel: "icon",
      type: "image/png",
      href: "/favicon-96x96.png",
      sizes: "96x96",
    },
    { rel: "manifest", href: "/site.webmanifest" },
  ],
});
</script>

<template>
  <CompetitionsLayout :event="event" :subline="subline">
    <template #hero>
      <CompetitionsHero :event="heroEvent" />
    </template>

    <slot />

    <template #footer>
      <CompetitionsFooter :event="event">
        Copyright/Urheberrecht aller Bilder:
        <a href="https://www.kappelmeier-fotografie.de" style="color: inherit"
          >Kappelmeier Fotografie</a
        >
      </CompetitionsFooter>
    </template>
  </CompetitionsLayout>
</template>
