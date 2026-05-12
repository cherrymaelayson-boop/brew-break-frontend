<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
  >
    <div
      class="bg-[#4a2204] rounded-lg shadow-lg max-w-md w-full mx-4 relative"
    >
      <!-- Close Button -->
      <button
        class="absolute top-2 right-2 text-white hover:text-gray-400
               text-xl font-bold cursor-pointer"
        @click="close"
      >
        ✕
      </button>

      <!-- Header -->
      <div class="px-6 pt-6">
        <h3 class="text-lg font-semibold text-white">
          {{ title }}
        </h3>
      </div>

      <!-- Body -->
      <div class="px-6 py-4">
        <p class="text-white">
          {{ message }}
        </p>
      </div>

      <!-- Footer -->
      <div class="px-6 pb-6 flex justify-end space-x-2">
        <button
          class="px-4 py-2 rounded text-white hover:opacity-70
                 transition cursor-pointer"
          :class="color"
          @click="confirm"
        >
          {{ confirmLabel }}
        </button>

        <button
          class="px-4 py-2 rounded bg-gray-400 hover:bg-gray-600
                 cursor-pointer transition"
          @click="close"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

/* Props */
defineProps({
  title: String,
  message: String,
  confirmLabel: {
    type: String,
    default: "Confirm",
  },
  color: {
    type: String,
    default: "bg-red-500",
  },
});

/* Emits */
const emit = defineEmits(["confirm"]);

/* State */
const isOpen = ref(false);

/* Methods */
const showModal = () => {
  isOpen.value = true;
};

const close = () => {
  isOpen.value = false;
};

const confirm = () => {
  emit("confirm");
  close();
};

/* Expose methods to parent (Vue version of forwardRef) */
defineExpose({
  showModal,
  close,
});
</script>
