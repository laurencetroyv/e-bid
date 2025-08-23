import { Tooltip } from "primevue"

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("tooltip", Tooltip)
})
