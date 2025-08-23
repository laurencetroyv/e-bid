<template>
  <div class="bg-white dark:bg-surface-800 rounded-xl border border-surface-200 dark:border-surface-700 overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
    <div class="relative">
      <img
        :src="item.attachments[0]"
        :alt="item.title"
        class="w-full h-48 object-cover"
      >
      <div class="absolute top-3 left-3 flex gap-2">
        <span
          v-if="item.isHot"
          class="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full"
        >
          Hot
        </span>
        <span
          v-if="item.isNew"
          class="bg-green-500 text-white text-xs font-medium px-2 py-1 rounded-full"
        >
          New
        </span>
      </div>
      <div class="absolute top-3 right-3">
        <PrimevueButton
          icon="pi pi-heart"
          variant="text"
          size="small"
          class="bg-white/90 hover:bg-white"
          @click.stop="toggleWatchlist(item.id)"
        />
      </div>
      <div class="absolute bottom-3 right-3 bg-black/70 text-white text-sm font-medium px-3 py-1 rounded-full">
        {{ formatTimeRemaining(item.endTime) }}
      </div>
    </div>
    <div class="p-5">
      <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-2 line-clamp-2">
        {{ item.title }}
      </h3>
      <p class="text-surface-600 dark:text-surface-400 text-sm mb-3 line-clamp-2">
        {{ item.description }}
      </p>
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-sm text-surface-500 dark:text-surface-400">
            Current Bid
          </span>
          <span class="text-lg font-bold text-primary-600 dark:text-primary-400">
            ${{ item.currentBid.toLocaleString() }}
          </span>
        </div>
        <div class="flex items-center justify-between text-sm">
          <span class="text-surface-500 dark:text-surface-400">
            {{ item.bidCount }} bids
          </span>
          <span class="text-surface-500 dark:text-surface-400">
            by {{ item.seller }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IAuctionItem } from "~/types/auction-item-type"

import { formatTimeRemaining } from "~/utils/format-time-remaining"

interface Props {
  item: IAuctionItem
}

defineProps<Props>()

const toggleWatchlist = (itemId: number) => {
  console.log("Toggle watchlist for item:", itemId)
}
</script>
