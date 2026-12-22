<template>
  <h2 class="title mt-6">
    Impressionen von der Premiere
    <p class="subtitle">Schachmatt Ulm 2025</p>
  </h2>

  <!-- columns statt fixed-grid: das misst die Inhaltsspalte und wäre am Desktop einspaltig -->
  <div class="columns is-multiline is-variable is-1">
    <div v-for="bild in bilder" :key="bild" class="column is-6">
      <figure class="image">
        <img :src="`/images/2025/${bild}.jpg`" alt="" />
      </figure>
    </div>
  </div>

  <figure class="image is-16by9">
    <iframe
      class="has-ratio"
      width="640"
      height="360"
      src="https://streamable.com/e/khpm6t?autoplay=0&loop=0"
      frameborder="0"
      allowfullscreen
    ></iframe>
  </figure>
</template>

<script setup>
const bilder = [
  "268_DSC02884",
  "767_Z7B_0270",
  "489_Z7A_1346",
  "636_DSC09661",
  // Zeile 3 soll optisch zur Mitte laufen: 611 (läuft nach links) muss rechts stehen, 716 (läuft nach vorn) links
  "716_DSC03246",
  "611_DSC03134",
  "423_DSC09566",
  "811_Z7B_0414",
];
</script>
