<template>
  <p>
    {{ route.params.type }} category type
  </p>
</template>

<script lang="ts" setup>
const route = useRoute()
</script>
