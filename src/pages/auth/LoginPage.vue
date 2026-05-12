<template>
  <div class="p-3 font-mono">
    <h1 class="text-4xl font-bold text-[#4a2204] mb-10 relative inline-block">
      Sign In
      <span
        class="absolute left-1/2 -bottom-5 w-20 h-1 bg-[#4a2204] -translate-x-1/2 rounded"
      ></span>
    </h1>

    <form @submit.prevent="handleLogin" class="space-y-6">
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
          :type="showPassword ? 'text' : 'password'"
          v-model="password"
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

      <!-- Remember me & Forgot password -->
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <input
            type="checkbox"
            id="rememberMe"
            class="h-4 w-4 text-[#4a2204] border-[#4a2204] cursor-pointer"
          />
          <label
            for="rememberMe"
            class="text-sm text-[#4a2204] font-semibold"
          >
            Remember me
          </label>
        </div>

        <button
          type="button"
          class="text-sm text-[#4a2204] hover:underline font-semibold cursor-pointer"
          @click="forgotPassword"
        >
          Forgot Password?
        </button>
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
          Logging in...
        </span>
        <span v-else>Login</span>
      </button>
    </form>

    <div class="flex justify-center mt-5">
      <span>Don't have an account?</span>&nbsp;
      <RouterLink to="/register">
        <span class="font-bold underline cursor-pointer">Register</span>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Icon } from "@iconify/vue";
import { toast } from "vue-hot-toast";

import { loginUser } from "../../services/auth";
import { useAuthStore } from "../../stores/useAuthStore";

/* State */
const showPassword = ref(false);
const showLoading = ref(false);
const email = ref("");
const password = ref("");

/* Store & Router */
const auth = useAuthStore();
const router = useRouter();

/* Login */
const handleLogin = async () => {
  showLoading.value = true;

  try {
    const response = await loginUser({
      email: email.value,
      password: password.value,
    });

    auth.setUserId(response.user.id);
    auth.setUser(response.user);
    auth.setRole(response.user.role);
    auth.setToken(response.token);

    toast.success("Login successful!");

    if (response.user.role === "admin") {
      router.push("/admin/dashboard");
    } else {
      router.push("/staff/dashboard");
    }
  } catch (err) {
    console.error("Login failed:", err);
    toast.error(err?.message || "Login failed.");
  } finally {
    showLoading.value = false;
  }
};

const forgotPassword = () => {
  console.log("Forgot Password");
};
</script>