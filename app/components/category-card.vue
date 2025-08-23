<template>
  <div class="bg-white dark:bg-surface-800 rounded-xl border border-surface-200 dark:border-surface-700 overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
    <div class="relative h-48 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
      <div class="absolute inset-0 flex items-center justify-center">
        <Icon
          :name="category.icon"
          class="w-16 h-16 text-primary-600 dark:text-primary-400"
        />
      </div>
      <div class="absolute top-4 right-4 bg-white dark:bg-surface-800 rounded-full px-3 py-1 text-sm font-medium text-surface-700 dark:text-surface-300">
        {{ category.itemCount }} items
      </div>
    </div>
    <div class="p-6">
      <h3 class="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-2">
        {{ category.name }}
      </h3>
      <p class="text-surface-600 dark:text-surface-400 text-sm mb-4">
        {{ category.description }}
      </p>
      <div class="flex items-center justify-between">
        <span class="text-sm text-primary-600 dark:text-primary-400 font-medium">
          Starting from ${{ category.startingPrice }}
        </span>
        <Icon
          name="ph:arrow-right"
          class="w-5 h-5 text-surface-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  category: object
}

defineProps<Props>()
</script>
