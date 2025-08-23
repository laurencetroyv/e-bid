<template>
  <div
    v-if="isLoading"
    class="flex flex-col h-screen w-full items-center justify-center"
  >
    <PrimevueProgressSpinner />
  </div>

  <div
    v-else
    class="flex flex-col"
  >
    <div class="flex flex-row items-start justify-between">
      <div class="flex flex-row space-x-6">
        <PrimevueCarousel
          :value="item?.attachments"
          :num-visible="1"
          :num-scroll="1"
          circular
          :autoplay-interval="4000"
          class="mb-6"
        >
          <template #item="slotProps">
            <div class="relative overflow-hidden rounded-2xl shadow-2xl">
              <PrimevueImage
                :src="slotProps.data"
                class="w-full h-72 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                alt="E-bid showcase"
                preview
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </template>
        </PrimevueCarousel>

        <div class="flex flex-col">
          <p>{{ item?.title }}</p>
          <p>{{ item?.description }}</p>
        </div>

        <div class="rounded border p-4">
          <p>Bidding List</p>

          <PrimevueDataTable>
            <PrimevueColumn
              field="username"
              header="Username"
            />
            <PrimevueColumn
              field="price"
              header="Price"
            />
          </PrimevueDataTable>

          <PrimevueInplace>
            <template #display>
              <p>Add Bid</p>
            </template>
            <template #content>
              <PrimevueInputNumber
                input-id="currency-philippines"
                mode="currency"
                currency="PHP"
                locale="ph-PHP"
                fluid
              />
            </template>
          </PrimevueInplace>
        </div>
      </div>
    </div>

    <div class="flex flex-col">
      <p>Suggestions</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="suggestion in auctionItems"
          :key="suggestion.id"
          class="group cursor-pointer"
        >
          <auction-item-card :item="suggestion" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { IAuctionItem } from "~/types/auction-item-type"

import { auctionItems } from "~/mock/auction-items"
import AuctionItemCard from "~/components/auction-item-card.vue"

const route = useRoute()

const item = ref<IAuctionItem>()
const isLoading = ref(false)

onMounted(async () => {
  const seller = route.params.id as string
  const itemId = route.params.item as string

  // setTimeout(() => isLoading.value = false, 2500)

  item.value = auctionItems.find((item) => {
    console.log("seller", item.seller === seller, seller, item.seller)
    console.log("item", item.id === Number(itemId), itemId, item.id)
    return item.seller === seller && item.id === Number(itemId)
  })
})
</script>
