<template>
  <aside
    class="flex flex-col md:flex-row max-h-screen lg:fixed lg:h-screen overflow-y-auto font-mono"
  >
    <!-- MOBILE HEADER -->
    <div class="md:hidden fixed top-0 left-0 right-0 bg-[#d6ba73] z-40">
      <div class="flex items-center justify-between px-4 py-3">
        <button @click="toggleSidebar" class="p-2 rounded-md">
          <Icon :icon="isSidebarOpen ? 'mdi:close' : 'mdi:menu'" width="20" />
        </button>

        <div class="text-lg font-extrabold text-[#4a2204]">
          Brew Break Coffee
        </div>
      </div>
    </div>

    <!-- OVERLAY (MOBILE) -->
    <div
      v-if="isSidebarOpen"
      class="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
      @click="toggleSidebar"
    />

    <!-- SIDEBAR -->
    <div
      class="fixed md:static flex flex-col h-screen bg-[#d6ba73] shadow-4xl w-64
             transform transition-transform duration-300 ease-in-out
             top-0 left-0 md:translate-x-0 z-40"
      :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <!-- TITLE -->
      <div class="flex items-center justify-center py-6">
        <h1 class="text-2xl font-extrabold text-[#4a2204] tracking-wide">
          Brew Break Coffee
        </h1>
      </div>

      <div class="border-t border-gray-300"></div>

      <!-- NAVIGATION -->
      <nav class="flex-1 p-4">
        <ul class="space-y-2 text-sm">
          <li v-for="item in navItems" :key="item.path">
            <RouterLink
              :to="item.path"
              class="flex items-center px-4 py-2.5 font-semibold rounded-lg cursor-pointer"
              :class="
                isActive(item.path)
                  ? 'bg-[#a66a30] text-white'
                  : 'hover:bg-[#f0ab6a]'
              "
            >
              <Icon :icon="item.icon" class="mr-3" width="16" />
              {{ item.label }}
            </RouterLink>
          </li>

          <!-- LOGOUT -->
          <li>
            <button
              type="button"
              class="w-full flex items-center px-4 py-2.5 font-semibold
                     hover:bg-[#f0ab6a] rounded-lg cursor-pointer"
              @click="openLogoutModal"
            >
              <Icon icon="mdi:logout" class="mr-3" width="16" />
              Sign out
            </button>
          </li>
        </ul>
      </nav>

      <!-- USER INFO -->
      <div class="p-4 border-t border-gray-300">
        <div class="flex items-center space-x-3">
          <span
            class="w-10 h-10 bg-[#4a2204] text-white rounded-full
                   flex items-center justify-center"
          >
            {{ getInitials(auth.user?.name) }}
          </span>

          <div>
            <p class="text-sm font-bold">
              {{ auth.user?.name || "No name" }}
            </p>
            <p class="text-xs text-gray-700">
              Role: {{ auth.role || "User" }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- LOGOUT MODAL -->
    <ModalDialog
      ref="modalRef"
      title="Confirm Logout"
      message="Are you sure you want to log out?"
      confirmLabel="Yes, Logout"
      color="bg-red-500"
      @confirm="handleLogoutConfirm"
    />
  </aside>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import { Icon } from "@iconify/vue";

import ModalDialog from "@/components/commons/ModalDialog.vue";
import { useAuthStore } from "@/stores/useAuthStore";
import { staffNavItems, adminNavItems } from "@/lib/sidebarNavItems";
import { getInitials } from "@/utils/getInitials";

/* ROUTER */
const route = useRoute();
const router = useRouter();

/* STORE (NO DESTRUCTURING ❗) */
const auth = useAuthStore();

/* SIDEBAR STATE */
const isSidebarOpen = ref(false);
const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

/* AUTO CLOSE ON ROUTE CHANGE */
watch(
  () => route.path,
  () => {
    isSidebarOpen.value = false;
  }
);

/* NAV ITEMS */
const navItems = computed(() =>
  auth.role === "admin" ? adminNavItems : staffNavItems
);

/* ACTIVE ROUTE */
const isActive = (path) => route.path === path;

/* LOGOUT MODAL */
const modalRef = ref(null);
const openLogoutModal = () => {
  modalRef.value?.showModal();
};

/* LOGOUT */
const handleLogoutConfirm = async () => {
  await auth.logout();
  modalRef.value?.close();
  router.push("/login");
};
</script>