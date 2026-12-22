<!-- ImageSection aus dem Layer mit kurzer Bildunterschrift: grau und dicht unter dem Bild.
     Für längere Texte mit Überschrift (Ausflugsziele) direkt ImageSection nehmen.
     Props wie ImageSection (url, position, ratio), Slot = Bildunterschrift. -->
<template>
  <div class="bild-mit-unterschrift">
    <ImageSection v-bind="$attrs">
      <p class="has-text-grey"><slot /></p>
    </ImageSection>
  </div>
</template>

<script setup>
defineOptions({ inheritAttrs: false });
</script>

<style scoped>
.bild-mit-unterschrift :deep(.section) {
  padding-top: 0.75rem;
  padding-bottom: 0;
}
</style>
