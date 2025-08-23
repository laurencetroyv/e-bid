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
                Join E-bid Today
              </h2>
              <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
                Create your account and start bidding on amazing items.
                Join our growing community of auction enthusiasts worldwide.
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
              Create Account
            </h1>
            <p class="text-gray-600 dark:text-gray-300">
              Fill in your details to get started
            </p>
          </div>

          <PrimevueForm
            class="space-y-6"
            @submit="handleSignUp"
          >
            <!-- Full Name -->
            <PrimevueFormField
              v-slot="$field"
              name="fullName"
            >
              <label
                for="fullName"
                class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Full Name
              </label>
              <PrimevueInputText
                id="fullName"
                v-model="form.fullName"
                placeholder="Enter your full name"
                type="text"
                fluid
                @blur="validateFullName"
              />
              <PrimevueMessage
                v-if="$field.error?.message"
                severity="error"
                variant="simple"
              >
                {{ $field.error?.message }}
              </PrimevueMessage>
            </PrimevueFormField>

            <!-- Username -->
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
                v-model="form.username"
                placeholder="Choose a username"
                type="text"
                fluid
                @blur="validateUsername"
              />
              <PrimevueMessage
                v-if="$field.error?.message"
                severity="error"
                variant="simple"
              >
                {{ $field.error?.message }}
              </PrimevueMessage>
            </PrimevueFormField>

            <!-- Email -->
            <PrimevueFormField
              v-slot="$field"
              name="email"
            >
              <label
                for="email"
                class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Email Address
              </label>
              <PrimevueInputText
                id="email"
                v-model="form.email"
                placeholder="Enter your email"
                type="email"
                fluid
                @blur="validateEmail"
              />
              <PrimevueMessage
                v-if="$field.error?.message"
                severity="error"
                variant="simple"
              >
                {{ $field.error?.message }}
              </PrimevueMessage>
            </PrimevueFormField>

            <!-- Password -->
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
                placeholder="Create a strong password"
                :feedback="true"
                toggle-mask
                fluid
                @blur="validatePassword"
              />
              <PrimevueMessage
                v-if="$field.error?.message"
                severity="error"
                variant="simple"
              >
                {{ $field.error?.message }}
              </PrimevueMessage>
            </PrimevueFormField>

            <!-- Confirm Password -->
            <PrimevueFormField
              v-slot="$field"
              name="confirmPassword"
            >
              <label
                for="confirmPassword"
                class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Confirm Password
              </label>
              <PrimevuePassword
                id="confirmPassword"
                v-model="form.confirmPassword"
                placeholder="Confirm your password"
                :feedback="false"
                toggle-mask
                fluid
                @blur="validateConfirmPassword"
              />
              <PrimevueMessage
                v-if="$field.error?.message"
                severity="error"
                variant="simple"
              >
                {{ $field.error?.message }}
              </PrimevueMessage>
            </PrimevueFormField>

            <!-- Terms Agreement -->
            <div class="flex items-start space-x-3">
              <PrimevueCheckbox
                id="agreeTerms"
                v-model="form.agreeTerms"
                :binary="true"
                class="mt-1"
              />
              <label
                for="agreeTerms"
                class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
              >
                I agree to the
                <a
                  href="#"
                  class="text-primary-600 hover:text-primary-500 dark:text-primary-400 transition-colors"
                >Terms of Service</a>
                and
                <a
                  href="#"
                  class="text-primary-600 hover:text-primary-500 dark:text-primary-400 transition-colors"
                >Privacy Policy</a>
              </label>
            </div>

            <PrimevueButton
              label="Create Account"
              type="submit"
              fluid
              :loading="isLoading"
              :disabled="!form.agreeTerms"
            />
          </PrimevueForm>

          <!-- Sign In Link -->
          <p class="text-center text-sm text-gray-600 dark:text-gray-300">
            Already have an account?
            <NuxtLink
              to="/sign-in"
              class="text-primary-600 hover:text-primary-500 dark:text-primary-400 font-medium transition-colors"
            >
              Sign in here
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
interface SignUpForm {
  fullName: string
  username: string
  email: string
  password: string
  confirmPassword: string
  agreeTerms: boolean
}

definePageMeta({ layout: false })

const form = ref<SignUpForm>({
  fullName: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreeTerms: false,
})

const isLoading = ref(false)

const carousel = [
  "https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=1444&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1578926078640-668b1fb75403?q=80&w=1666&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1692816142871-e3894a3dc48e?q=80&w=1634&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1579541671172-43429ce17aca?q=80&w=1465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1584278773680-8d940a213dcf?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
]

// Validation functions (implement with your validation library)
const validateFullName = () => {
  // Add validation logic
}

const validateUsername = () => {
  // Add validation logic
}

const validateEmail = () => {
  // Add validation logic
}

const validatePassword = () => {
  // Add validation logic
}

const validateConfirmPassword = () => {
  // Add validation logic to check if passwords match
}

const handleSignUp = async (event: Event) => {
  event.preventDefault()

  // Validate all fields using zod or your preferred validation library
  if (!form.value.agreeTerms) {
    console.error("Must agree to terms")
    return
  }

  if (form.value.password !== form.value.confirmPassword) {
    console.error("Passwords don't match")
    return
  }

  isLoading.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Handle successful sign up
    console.log("Sign up successful:", form.value)

    // Redirect to sign in or dashboard
    await navigateTo("/sign-in?message=Account created successfully")
  }
  catch (error) {
    console.error("Sign up failed:", error)
    // Show error message
  }
  finally {
    isLoading.value = false
  }
}
</script>
