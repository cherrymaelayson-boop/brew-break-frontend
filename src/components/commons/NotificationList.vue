<template>
  <div class="flex flex-col items-center space-y-4 w-full max-w-4xl">
    <!-- Loading -->
    <p v-if="loading" class="text-white text-md italic mt-10">
      Loading notifications...
    </p>

    <!-- Empty -->
    <p
      v-else-if="notifications.length === 0"
      class="text-white text-md italic mt-10"
    >
      No notifications yet.
    </p>

    <!-- List -->
    <div
      v-else
      v-for="c in notifications"
      :key="c.id"
      class="card shadow-md bg-[#d6ba73] p-5 rounded-lg font-mono w-full"
    >
      <div class="flex justify-between items-center">
        <div class="flex items-center gap-3">
          <!-- Icon -->
          <Icon
            :icon="getIcon(c.notification_type, c.status)"
            width="20"
          />

          <span class="text-lg font-extrabold text-[#4a2204]">
            {{ c.user?.name }}
            {{ c.text || `${c.notification_type} ${c.status}` }}
          </span>
        </div>

        <p class="text-sm text-gray-700">
          {{ fromNow(c.created_at) }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import moment from "moment";
import { Icon } from "@iconify/vue";

/* Props */
defineProps({
  notifications: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

/* Icon logic */
const getIcon = (type, status) => {
  if (type === "attendance") {
    return status === "check_in"
      ? "mdi:login"
      : "mdi:logout";
  }
  return "mdi:check-circle";
};

/* Time formatter */
const fromNow = (date) => {
  return moment(date).fromNow();
};
</script>
