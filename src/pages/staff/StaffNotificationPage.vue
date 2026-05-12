<template>
  <div class="flex flex-col items-center min-h-screen font-mono">
    <h1
      class="w-full text-white font-extrabold text-xl text-center mb-5
             border-b border-white pb-2"
    >
      View daily updates from your activity
    </h1>

    <!-- LOADING -->
    <div v-if="loading" class="text-white mt-10">
      Loading notifications...
    </div>

    <!-- EMPTY STATE -->
    <div
      v-else-if="!notifications.length"
      class="text-white mt-10 opacity-70"
    >
      No notifications yet.
    </div>

    <!-- LIST -->
    <NotificationList
      v-else
      :notifications="notifications"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";

import { useAuthStore } from "@/stores/useAuthStore";
import { getNotifications } from "@/services/notificationService";
import NotificationList from "@/components/commons/NotificationList.vue";

/* STORE */
const auth = useAuthStore();

/* STATE */
const notifications = ref([]);
const loading = ref(true);

/* FETCH NOTIFICATIONS */
const fetchNotifications = async () => {
  if (!auth.id) return;

  loading.value = true;

  try {
    const data = await getNotifications(auth.id);
    notifications.value = data || [];
  } catch (error) {
    console.error("Error fetching notifications:", error);
  } finally {
    loading.value = false;
  }
};

/* FETCH ON LOAD */
onMounted(fetchNotifications);

/* 🔑 IMPORTANT: refetch once auth is ready */
watch(
  () => auth.id,
  (newId) => {
    if (newId) {
      fetchNotifications();
    }
  }
);
</script>
