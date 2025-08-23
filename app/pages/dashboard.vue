<template>
  <div class="space-y-8">
    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-surface-900 dark:text-surface-100">
          Dashboard
        </h1>
        <p class="text-surface-600 dark:text-surface-400 mt-1">
          Welcome back! Here's what's happening in your auctions.
        </p>
      </div>

      <div class="flex items-center gap-3">
        <PrimevueIconField>
          <PrimevueInputIcon class="pi pi-search" />
          <PrimevueInputText
            v-model="searchQuery"
            placeholder="Search items..."
            class="w-64"
          />
        </PrimevueIconField>
        <PrimevueButton
          icon="pi pi-plus"
          label="List Item"
          class="hidden sm:inline-flex"
        />
      </div>
    </div>

    <!-- Featured Categories -->
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-100">
          Featured Categories
        </h2>
        <NuxtLink
          to="/categories"
          class="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium flex items-center gap-1 transition-colors"
        >
          View all
          <Icon
            name="ph:arrow-right"
            class="w-4 h-4"
          />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="category in featuredCategories"
          :key="category.id"
          class="group cursor-pointer"
          @click="navigateToCategory(category.slug)"
        >
          <category-card :category="category" />
        </div>
      </div>
    </div>

    <!-- Latest Items -->
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-100">
          Latest Items
        </h2>
        <NuxtLink
          to="/auctions"
          class="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium flex items-center gap-1 transition-colors"
        >
          View all auctions
          <Icon
            name="ph:arrow-right"
            class="w-4 h-4"
          />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="item in auctionItems"
          :key="item.id"
          class="group cursor-pointer"
          @click="navigateToItem(item)"
        >
          <auction-item-card :item="item" />
        </div>
      </div>
    </div>

    <!-- Ending Soon -->
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-100">
          Ending Soon
        </h2>
        <NuxtLink
          to="/ending-soon"
          class="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium flex items-center gap-1 transition-colors"
        >
          View all
          <Icon
            name="ph:arrow-right"
            class="w-4 h-4"
          />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="item in endingSoonItems"
          :key="item.id"
          class="group cursor-pointer"
          @click="navigateToItem(item)"
        >
          <div class="bg-white dark:bg-surface-800 rounded-xl border-2 border-orange-200 dark:border-orange-800 overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
            <div class="flex">
              <img
                :src="item.image"
                :alt="item.title"
                class="w-24 h-24 object-cover"
              >
              <div class="flex-1 p-4">
                <h3 class="font-semibold text-surface-900 dark:text-surface-100 mb-1 line-clamp-1">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-surface-600 dark:text-surface-400 mb-2">
                  Current: <span class="font-semibold text-primary-600 dark:text-primary-400">${{ item.currentBid.toLocaleString() }}</span>
                </p>
                <div class="flex items-center justify-between">
                  <span class="text-xs text-orange-600 dark:text-orange-400 font-medium bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded">
                    {{ formatTimeRemaining(item.endTime) }}
                  </span>
                  <Icon
                    name="ph:clock"
                    class="w-4 h-4 text-orange-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { IAuctionItem } from "~/types/auction-item-type"

import { auctionItems } from "~/mock/auction-items"
import CategoryCard from "~/components/category-card.vue"
import AuctionItemCard from "~/components/auction-item-card.vue"
import { formatTimeRemaining } from "~/utils/format-time-remaining"

definePageMeta({
  layout: "default",
})

const searchQuery = ref("")

const featuredCategories = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    description: "Latest gadgets and tech items",
    icon: "ph:device-mobile",
    itemCount: 156,
    startingPrice: 25,
  },
  {
    id: 2,
    name: "Art & Antiques",
    slug: "art-antiques",
    description: "Rare collectibles and artwork",
    icon: "ph:palette",
    itemCount: 89,
    startingPrice: 100,
  },
  {
    id: 3,
    name: "Jewelry",
    slug: "jewelry",
    description: "Fine jewelry and watches",
    icon: "ph:diamond",
    itemCount: 67,
    startingPrice: 50,
  },
]

const endingSoonItems = [
  {
    id: 5,
    title: "Antique Pocket Watch",
    image: "https://images.unsplash.com/photo-1509048191080-d2e2678e67c4?w=100&h=100&fit=crop",
    currentBid: 450,
    endTime: new Date(Date.now() + 3600000 * 2),
  },
  {
    id: 6,
    title: "Designer Handbag",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop",
    currentBid: 320,
    endTime: new Date(Date.now() + 3600000 * 4),
  },
  {
    id: 7,
    title: "Vintage Camera",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=100&h=100&fit=crop",
    currentBid: 180,
    endTime: new Date(Date.now() + 3600000 * 6),
  },
]

const navigateToCategory = (slug: string) => {
  navigateTo(`/category/${slug}`)
}

const navigateToItem = (item: IAuctionItem) => {
  navigateTo(`/user/${item.seller}/${item.id}`)
}
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
