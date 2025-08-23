import Aura from "@primeuix/themes/aura"
import tailwindcss from "@tailwindcss/vite"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "@nuxt/icon", "@nuxt/image", "@primevue/nuxt-module"],
  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],
  compatibilityDate: "2025-07-15",

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  primevue: {
    components: {
      prefix: "Primevue",
    },
    options: {
      ripple: true,
      inputVariant: "filled",
      theme: {
        darkModeSelector: ".p-dark",
        options: {
          cssLayer: {
            name: "primevue",
            order: "theme, base, primevue",
          },
        },
        preset: {
          ...Aura,
          semantic: {
            ...Aura.semantic,
            primary: {
              50: "#f2f6ef",
              100: "#e5ecdf",
              200: "#ccd9bf",
              300: "#b2c69f",
              400: "#98b47e",
              500: "#7ea15e",
              600: "#65814b",
              700: "#4c6039",
              800: "#334026",
              900: "#192013",
              950: "#0d1009",
            },
          },
        },
      },
    },
  },
})
