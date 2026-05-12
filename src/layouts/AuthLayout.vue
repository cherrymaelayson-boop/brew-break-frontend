<template>
  <div class="relative min-h-screen flex items-center justify-center bg-black">
    <!-- Background Image -->
    <div
      class="absolute inset-0 bg-cover bg-center"
      :style="{ backgroundImage: `url(${bgImage})` }"
    ></div>

    <!-- Overlay -->
    <div class="absolute inset-0 bg-[#a66a30] opacity-60"></div>

    <!-- Content Wrapper -->
    <div
      class="relative flex justify-center items-center w-full max-w-6xl gap-20 px-4 lg:px-0"
    >
      <!-- Left Branding -->
      <div
        class="hidden lg:flex flex-col items-center justify-center jomhuria-regular overflow-hidden"
      >
        <span
          class="inline-block text-[120px] font-extrabold text-white leading-[1] -mb-[0]"
        >
          BREW
        </span>
        <span
          class="inline-block text-[120px] font-extrabold text-[#4a2204] leading-[1] -mb-[0]"
        >
          BREAK
        </span>
        <span
          class="inline-block text-[120px] font-extrabold text-black leading-[1]"
        >
          COFFEE
        </span>
      </div>

      <!-- Auth Card -->
      <div
        class="w-full max-w-lg bg-[#d6ba73] rounded-2xl overflow-y-auto relative z-10 shadow-lg"
      >
        <div class="p-6 lg:p-12 flex flex-col justify-center">
          <!-- Vue equivalent of <Outlet /> -->
          <RouterView />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import bgImage from "@/assets/images/bg-img.jpg";
import { RouterView } from "vue-router";
</script>