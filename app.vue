<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
/* Bulma primary = Gelb der Treppenhäuser im Maritim, dunkle Schrift darauf */
:root {
  --bulma-primary-h: 49deg;
  --bulma-primary-s: 80%;
  --bulma-primary-l: 55%;
  --bulma-primary-invert-l: 10%;
}

/* Desktop: kein Schatten hinter dem Logo, der Himmel über dem Hotelturm reicht als Grund.
   Überschreibt den Verlauf aus CompetitionsHero des Layers, mobil bleibt er. */
.hero-column .hero-image.is-hidden-touch::after {
  display: none;
}
</style>
