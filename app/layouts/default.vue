<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
    <PrimevueToast />

    <div
      v-if="sidebarOpen && isMobile"
      class="fixed inset-0 bg-black/50 z-30 lg:hidden"
      @click="closeSidebar"
    />

    <header class="lg:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-br from-blue-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 border-b border-surface-200 dark:border-surface-700 shadow-sm">
      <div class="flex items-center justify-between px-4 py-3">
        <div class="flex items-center space-x-3">
          <PrimevueButton
            icon="pi pi-bars"
            variant="text"
            size="small"
            @click="toggleSidebar"
          />
          <h1 class="font-arizonia text-xl text-primary-600 dark:text-primary-400">
            E-bid
          </h1>
        </div>

        <PrimevueAvatar
          label="U"
          class="bg-primary-500"
          shape="circle"
          size="small"
        />
      </div>
    </header>

    <div class="flex">
      <nav
        class="fixed inset-y-0 left-0 z-40 bg-gradient-to-br from-blue-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 border-r border-surface-200 dark:border-surface-700 transition-all duration-300 ease-in-out shadow-lg"
        :class="[
          'lg:translate-x-0',
          sidebarOpen ? 'lg:w-72' : 'lg:w-24',
          'lg:block',
          sidebarOpen && isMobile ? 'translate-x-0 w-72' : '-translate-x-full w-72',
          !isMobile && !sidebarOpen ? 'w-24' : 'w-72',
        ]"
      >
        <div :class="`flex flex-col h-full ${!sidebarOpen && !isMobile ? 'items-center' : ''}`">
          <!-- Logo Section (Desktop Only) -->
          <div class="hidden lg:block p-4 border-b border-surface-200 dark:border-surface-700">
            <div class="flex items-center justify-between">
              <div class="flex items-center justify-between w-full">
                <h1
                  v-show="sidebarOpen"
                  class="font-arizonia text-2xl text-primary-600 dark:text-primary-400 ml-3 transition-opacity duration-300"
                >
                  E-bid
                </h1>

                <PrimevueButton
                  icon="pi pi-bars"
                  variant="text"
                  @click="toggleSidebar"
                />
              </div>
            </div>
          </div>

          <div
            :class="[
              'lg:hidden p-4 dark:border-surface-700',
              isMobile ? '' : 'border-b border-surface-200',
            ]"
          >
            <div class="flex items-center justify-between">
              <h1 class="font-arizonia text-2xl text-primary-600 dark:text-primary-400">
                E-bid
              </h1>
              <PrimevueButton
                icon="pi pi-times"
                variant="text"
                @click="closeSidebar"
              />
            </div>
          </div>

          <div class="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
            <div class="mb-6">
              <h3
                v-show="sidebarOpen || isMobile"
                class="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3 px-2 transition-opacity duration-300"
              >
                Main Menu
              </h3>
              <nav class="space-y-1">
                <NuxtLink
                  to="/dashboard"
                  class="flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300 relative group"
                  exact-active-class="bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                  @click="handleNavClick"
                >
                  <Icon
                    v-tooltip="!sidebarOpen && !isMobile ? 'Dashboard' : undefined"
                    name="ph:house"
                    class="w-5 h-5 flex-shrink-0"
                  />
                  <span
                    v-show="sidebarOpen || isMobile"
                    class="ml-3 transition-opacity duration-300"
                  >
                    Dashboard
                  </span>
                </NuxtLink>
                <NuxtLink
                  to="/auctions"
                  class="flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300 relative group"
                  active-class="bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                  @click="handleNavClick"
                >
                  <Icon
                    v-tooltip="!sidebarOpen && !isMobile ? 'Live Auctions' : undefined"
                    name="ph:gavel"
                    class="w-5 h-5 flex-shrink-0"
                  />
                  <span
                    v-show="sidebarOpen || isMobile"
                    class="ml-3 transition-opacity duration-300"
                  >
                    Live Auctions
                  </span>
                </NuxtLink>
                <NuxtLink
                  to="/my-bids"
                  class="flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300 relative group"
                  active-class="bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                  @click="handleNavClick"
                >
                  <Icon
                    v-tooltip="!sidebarOpen && !isMobile ? 'My Bids' : undefined"
                    name="ph:hand"
                    class="w-5 h-5 flex-shrink-0"
                  />
                  <span
                    v-show="sidebarOpen || isMobile"
                    class="ml-3 transition-opacity duration-300"
                  >
                    My Bids
                  </span>
                </NuxtLink>
                <NuxtLink
                  to="/watchlist"
                  class="flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300 relative group"
                  active-class="bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                  @click="handleNavClick"
                >
                  <Icon
                    v-tooltip="!sidebarOpen && !isMobile ? 'Watchlist' : undefined"
                    name="ph:heart"
                    class="w-5 h-5 flex-shrink-0"
                  />
                  <span
                    v-show="sidebarOpen || isMobile"
                    class="ml-3 transition-opacity duration-300"
                  >
                    Watchlist
                  </span>
                </NuxtLink>
              </nav>
            </div>

            <div class="mb-6">
              <h3
                v-show="sidebarOpen || isMobile"
                class="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3 px-2 transition-opacity duration-300"
              >
                Categories
              </h3>
              <nav class="space-y-1">
                <NuxtLink
                  v-for="category in categories"
                  :key="category.id"
                  v-tooltip="!sidebarOpen && !isMobile ? category.name : undefined"
                  :to="`/category/${category.slug}`"
                  class="flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-700 dark:text-surface-300 relative group"
                  active-class="bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                  @click="handleNavClick"
                >
                  <Icon
                    :name="category.icon"
                    class="w-5 h-5 flex-shrink-0"
                  />
                  <span
                    v-show="sidebarOpen || isMobile"
                    class="ml-3 transition-opacity duration-300"
                  >
                    {{ category.name }}
                  </span>
                </NuxtLink>
              </nav>
            </div>
          </div>

          <div class="border-t border-surface-200 dark:border-surface-700 p-3">
            <div class="flex items-center space-x-3 relative group">
              <PrimevueAvatar
                v-tooltip="!sidebarOpen && !isMobile ? 'Username' : undefined"
                label="U"
                class="bg-primary-500 flex-shrink-0"
                shape="circle"
                size="small"
              />
              <div
                v-show="sidebarOpen || isMobile"
                class="flex-1 min-w-0 transition-opacity duration-300"
              >
                <p class="text-sm font-medium text-surface-900 dark:text-surface-100">
                  User Name
                </p>
                <p class="text-xs text-surface-500 dark:text-surface-400">
                  user@example.com
                </p>
              </div>
              <PrimevueButton
                v-show="sidebarOpen || isMobile"
                icon="pi pi-cog"
                variant="text"
                size="small"
                class="transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </nav>

      <main
        class="flex-1 min-h-screen transition-all duration-300 ease-in-out"
        :class="[
          isMobile ? 'pt-16' : 'pt-0',
          !isMobile ? (sidebarOpen ? 'ml-72' : 'ml-24') : 'ml-0',
        ]"
      >
        <div class="p-6">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
const sidebarOpen = ref(false)
const isMobile = ref(false)

const categories = [
  { id: 1, name: "Electronics", slug: "electronics", icon: "ph:device-mobile" },
  { id: 2, name: "Art & Antiques", slug: "art-antiques", icon: "ph:palette" },
  { id: 3, name: "Jewelry", slug: "jewelry", icon: "ph:diamond" },
  { id: 4, name: "Collectibles", slug: "collectibles", icon: "ph:treasure-chest" },
  { id: 5, name: "Fashion", slug: "fashion", icon: "ph:t-shirt" },
  { id: 6, name: "Home & Garden", slug: "home-garden", icon: "ph:house-simple" },
]

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const handleNavClick = () => {
  // Close sidebar on mobile when navigating
  if (isMobile.value) {
    closeSidebar()
  }
}

// Check if screen is mobile size
const checkMobile = () => {
  isMobile.value = window.innerWidth < 1024 // lg breakpoint
}

// Handle escape key to close sidebar
onMounted(() => {
  // Initial mobile check
  checkMobile()

  // Listen for window resize
  const handleResize = () => {
    checkMobile()
    // Close sidebar when switching from mobile to desktop
    if (!isMobile.value) {
      sidebarOpen.value = false
    }
  }

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape" && sidebarOpen.value) {
      closeSidebar()
    }
  }

  window.addEventListener("resize", handleResize)
  document.addEventListener("keydown", handleEscape)

  onUnmounted(() => {
    window.removeEventListener("resize", handleResize)
    document.removeEventListener("keydown", handleEscape)
  })
})
</script>
