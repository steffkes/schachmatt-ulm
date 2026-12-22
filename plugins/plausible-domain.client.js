// Plausible-Seite = Hostname ohne führendes www.
// (www.schachmatt-ulm.de → schachmatt-ulm.de).
// Läuft vor dem Plausible-Plugin, das sonst den Hostnamen mit www nimmt.
export default defineNuxtPlugin({
  name: "plausible-domain",
  enforce: "pre",
  setup() {
    useRuntimeConfig().public.plausible.domain = window.location.hostname.replace(/^www\./, "");
  },
});
