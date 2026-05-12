<template>
  <div class="flex flex-col items-center min-h-screen font-mono">
    <h1
      class="w-full text-white font-extrabold text-xl text-center mb-5
             border-b border-white pb-2"
    >
      View daily updates from your activity
    </h1>

    <NotificationList
      :notifications="notifications"
      :loading="loading"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

import { useAuthStore } from "../../stores/useAuthStore";
import { getAllNotifications } from "../../services/notificationService";
import NotificationList from "../../components/commons/NotificationList.vue";

/* Store */
const auth = useAuthStore();
const userId = auth.id;

/* State */
const notifications = ref([]);
const loading = ref(true);

/* Fetch notifications */
const fetchNotifications = async () => {
  if (!userId) return;

  try {
    const data = await getAllNotifications();
    notifications.value = data;
  } catch (error) {
    console.error("Error fetching notifications:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchNotifications);
</script>
