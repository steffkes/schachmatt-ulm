<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps({
  error: Object as () => NuxtError,
});

const handleError = () => clearError({ redirect: "/" });
</script>

<template>
  <NuxtLayout>
    <section class="section">
      <div class="container is-max-desktop">
        <PageIntro title="Schachmatt Ulm fand 2025 und 2026 statt">
          Weitere Ausgaben wird es nicht geben. Die aufgerufene Seite existiert
          nicht (mehr).
        </PageIntro>
        <button @click="handleError" class="button is-primary">
          Bring mich zur Startseite
        </button>
        <p class="mt-6 has-text-grey">
          Fehler {{ error?.statusCode }}
          <span v-if="error?.statusMessage"> / {{ error.statusMessage }} </span>
        </p>
      </div>
    </section>
  </NuxtLayout>
</template>
