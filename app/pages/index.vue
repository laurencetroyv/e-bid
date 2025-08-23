<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
    <div class="flex flex-col lg:flex-row min-h-screen">
      <div class="flex flex-col justify-between p-6 lg:p-8 lg:w-1/2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div class="flex items-center">
          <h1 class="font-arizonia text-4xl lg:text-5xl text-primary-600 dark:text-primary-400">
            E-bid
          </h1>
        </div>

        <div class="flex flex-col items-center justify-center flex-1 py-8">
          <div class="max-w-md w-full">
            <PrimevueCarousel
              :value="carousel"
              :num-visible="1"
              :num-scroll="1"
              circular
              :autoplay-interval="4000"
              :show-navigators="false"
              :show-indicators="true"
              class="mb-6"
            >
              <template #item="slotProps">
                <div class="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    :src="slotProps.data"
                    class="w-full h-72 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    alt="E-bid showcase"
                  >
                  <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </template>
            </PrimevueCarousel>

            <div class="text-center space-y-4">
              <h2 class="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white">
                Welcome to E-bid
              </h2>
              <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
                Discover amazing auctions and bid on unique items from around the world.
                Join thousands of satisfied users in our secure marketplace.
              </p>
            </div>
          </div>
        </div>

        <div class="hidden lg:block">
          <p class="text-sm text-gray-500 dark:text-gray-400">
            © 2025 E-bid. All rights reserved.
          </p>
        </div>
      </div>

      <div class="flex-1 lg:w-1/2 flex items-center justify-center p-6 lg:p-8">
        <div class="w-full max-w-md space-y-8">
          <div class="text-center space-y-2">
            <h1 class="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Sign In
            </h1>
            <p class="text-gray-600 dark:text-gray-300">
              Enter your credentials to access your account
            </p>
          </div>

          <PrimevueForm
            class="space-y-6"
            @submit="handleSignIn"
          >
            <PrimevueFormField
              v-slot="$field"
              name="username"
            >
              <label
                for="username"
                class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Username
              </label>
              <PrimevueInputText
                id="username"
                v-model="form.email"
                placeholder="Enter your username"
                type="text"
                fluid
              />
              <PrimevueMessage
                v-if="$field.error?.message"
                severity="error"
                variant="simple"
              >
                {{ $field.error?.message }}
              </PrimevueMessage>
            </PrimevueFormField>

            <PrimevueFormField
              v-slot="$field"
              name="password"
            >
              <label
                for="password"
                class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Password
              </label>
              <PrimevuePassword
                id="password"
                v-model="form.password"
                placeholder="Enter your password"
                :feedback="false"
                toggle-mask
                fluid
              />
              <PrimevueMessage
                v-if="$field.error?.message"
                severity="error"
                variant="simple"
              >
                {{ $field.error?.message }}
              </PrimevueMessage>
            </PrimevueFormField>

            <!-- Remember Me & Forgot Password -->
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <PrimevueCheckbox
                  id="remember"
                  v-model="form.rememberMe"
                  :binary="true"
                  class="mr-2"
                />
                <label
                  for="remember"
                  class="text-sm text-gray-600 dark:text-gray-300"
                >
                  Remember me
                </label>
              </div>
              <a
                href="#"
                class="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400 transition-colors"
              >
                Forgot password?
              </a>
            </div>

            <PrimevueButton
              label="Sign In"
              type="submit"
              fluid
              :loading="isLoading"
            />
          </PrimevueForm>

          <!-- Sign Up Link -->
          <p class="text-center text-sm text-gray-600 dark:text-gray-300">
            Don't have an account?
            <NuxtLink
              to="/sign-up"
              class="text-primary-600 hover:text-primary-500 dark:text-primary-400 font-medium transition-colors"
            >
              Sign up here
            </NuxtLink>
          </p>

          <!-- Terms -->
          <p class="text-center text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            By signing in, you agree to our
            <a
              href="#"
              class="text-primary-600 hover:text-primary-500 dark:text-primary-400 transition-colors"
            >Terms of Service</a>
            and
            <a
              href="#"
              class="text-primary-600 hover:text-primary-500 dark:text-primary-400 transition-colors"
            >Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
interface SignInForm {
  username: string
  password: string
  rememberMe: boolean
}

definePageMeta({ layout: false })

const form = ref<SignInForm>({
  username: "",
  password: "",
  rememberMe: false,
})

const isLoading = ref(false)

const carousel = [
  "https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=1444&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1578926078640-668b1fb75403?q=80&w=1666&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1692816142871-e3894a3dc48e?q=80&w=1634&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1579541671172-43429ce17aca?q=80&w=1465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1584278773680-8d940a213dcf?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
]

const handleSignIn = async (event: Event) => {
  event.preventDefault()

  // Validate all fields using zod

  isLoading.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Handle successful sign in
    console.log("Sign in successful:", form.value)

    // Redirect or show success message
    await navigateTo("/dashboard")
  }
  catch (error) {
    console.error("Sign in failed:", error)
    // Show error message
  }
  finally {
    isLoading.value = false
  }
}
</script>
