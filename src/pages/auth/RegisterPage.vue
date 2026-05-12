<template>
  <div class="font-mono">
    <form @submit.prevent="handleRegister" class="space-y-3">
      <!-- Name -->
      <div class="space-y-2">
        <label class="text-[#4a2204] font-semibold">Name</label>
        <div class="relative">
          <input
            type="text"
            v-model="name"
            placeholder="Enter your name"
            required
            class="w-full border-b border-gray-300 focus:border-[#4a2204]
                   outline-none py-3 text-[#4a2204]"
          />
          <Icon
            icon="mdi:account"
            class="absolute right-0 top-1/2 -translate-y-1/2
                   text-[#4a2204] text-xl"
          />
        </div>
      </div>

      <!-- Email -->
      <div class="space-y-2">
        <label class="text-[#4a2204] font-semibold">Email</label>
        <div class="relative">
          <input
            type="email"
            v-model="email"
            placeholder="Enter your email"
            required
            class="w-full border-b border-gray-300 focus:border-[#4a2204]
                   outline-none py-3 text-[#4a2204]"
          />
          <Icon
            icon="mdi:email"
            class="absolute right-0 top-1/2 -translate-y-1/2
                   text-[#4a2204] text-xl"
          />
        </div>
      </div>

      <!-- Password -->
      <div class="relative">
        <label class="text-[#4a2204] font-semibold">Password</label>
        <input
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Enter password"
          required
          class="w-full border-b border-gray-300 focus:border-[#4a2204]
                 outline-none py-3 text-[#4a2204]"
        />

        <Icon
          v-if="showPassword"
          icon="mdi:eye-off"
          class="absolute right-0 top-1/2 -translate-y-1/2
                 text-[#4a2204] text-xl cursor-pointer"
          @click="showPassword = false"
        />
        <Icon
          v-else
          icon="mdi:eye"
          class="absolute right-0 top-1/2 -translate-y-1/2
                 text-[#4a2204] text-xl cursor-pointer"
          @click="showPassword = true"
        />
      </div>

      <!-- Confirm Password -->
      <div class="relative">
        <label class="text-[#4a2204] font-semibold">Confirm Password</label>
        <input
          v-model="confirmPassword"
          :type="showConfirmPassword ? 'text' : 'password'"
          placeholder="Enter password"
          required
          class="w-full border-b border-gray-300 focus:border-[#4a2204]
                 outline-none py-3 text-[#4a2204]"
        />

        <Icon
          v-if="showConfirmPassword"
          icon="mdi:eye-off"
          class="absolute right-0 top-1/2 -translate-y-1/2
                 text-[#4a2204] text-xl cursor-pointer"
          @click="showConfirmPassword = false"
        />
        <Icon
          v-else
          icon="mdi:eye"
          class="absolute right-0 top-1/2 -translate-y-1/2
                 text-[#4a2204] text-xl cursor-pointer"
          @click="showConfirmPassword = true"
        />
      </div>

      <!-- Button -->
      <button
        type="submit"
        class="w-full text-white font-bold py-3 rounded-xl cursor-pointer
               bg-[#4a2204]"
        :class="showLoading
          ? 'opacity-60 cursor-not-allowed'
          : 'hover:bg-[#4a2204]/80'"
        :disabled="showLoading"
      >
        <span v-if="showLoading" class="flex items-center justify-center gap-2">
          <span class="loading loading-spinner loading-sm"></span>
          Loading...
        </span>
        <span v-else>Register</span>
      </button>
    </form>

    <div class="flex justify-center mt-5">
      <span>Already have an account ?</span>&nbsp;
      <RouterLink to="/">
        <span class="font-bold underline cursor-pointer">Login</span>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Icon } from "@iconify/vue";
import { toast } from "vue-hot-toast";

import { registerUser } from "../../services/auth";

/* State */
const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const showLoading = ref(false);

/* Router */
const router = useRouter();

/* Register logic */
const handleRegister = async () => {
  if (password.value !== confirmPassword.value) {
    toast.error("Passwords do not match!");
    return;
  }

  showLoading.value = true;

  try {
    const payload = {
      name: name.value,
      email: email.value,
      password: password.value,
    };

    await registerUser(payload);

    toast.success("Registration successful! Please login.");
    router.push("/");
  } catch (err) {
    console.error("Registration failed:", err);
    toast.error(err?.message || "Registration failed.");
  } finally {
    showLoading.value = false;
  }
};
</script>
