import "./static/custom.scss";

import { createApp } from "vue";
import App from "./App.vue";
import Particles from "@tsparticles/vue3";
import { loadSlim } from "@tsparticles/slim";
import { loadHyperspacePreset } from "@tsparticles/preset-hyperspace";
import "bootstrap-icons/font/bootstrap-icons.css";

const app = createApp(App);

app.use(Particles, {
  init: async (engine) => {
    await loadHyperspacePreset(engine);
  },
});

app.mount("#app");
