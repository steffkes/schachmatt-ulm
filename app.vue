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

/* Desktop: leichter Verlauf in Himmelblau statt des dunklen aus CompetitionsHero des Layers.
   Ganz ohne hat das Logo auf dem hellen Himmel nur etwa 2:1 Kontrast, so gut 3:1. */
:root .hero-column .hero-image.mit-verlauf.is-hidden-touch::after {
  background: radial-gradient(
    ellipse 75% 40% at 100% 0%,
    rgb(15 60 100 / 0.55),
    rgb(15 60 100 / 0.275) 45%,
    transparent 100%
  );
}
</style>
