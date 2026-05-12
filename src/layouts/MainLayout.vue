<template>
  <div class="flex min-h-screen relative overflow-hidden">
    <!-- BACKGROUND IMAGE (visual only) -->
    <div
      class="fixed inset-0 bg-cover bg-center pointer-events-none"
      :style="{ backgroundImage: `url(${bgImage})` }"
    ></div>

    <!-- OVERLAY (visual only) -->
    <div
      class="fixed inset-0 bg-[#a66a30] opacity-40 pointer-events-none"
    ></div>

    <!-- SIDEBAR (ALWAYS CLICKABLE) -->
    <aside
      class="fixed top-0 left-0 h-screen w-64 z-50 pointer-events-auto"
    >
      <Sidebar />
    </aside>

    <!-- MAIN CONTENT -->
    <div
      class="flex-1 ml-0 md:ml-64 relative z-10 pointer-events-auto"
    >
      <Header />

      <!-- Router content -->
      <main class="p-6 relative z-10 overflow-x-hidden">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from "@/components/nav/AppSidebar.vue";
import Header from "@/components/nav/AppHeader.vue";
import bgImage from "@/assets/images/bg-img.jpg";
import { RouterView } from "vue-router";
</script>
