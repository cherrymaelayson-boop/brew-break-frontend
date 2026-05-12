<template>
  <div class="bg-[#d6ba73] p-5 rounded-lg shadow-md">
    <div class="flex justify-between items-center">
      <div>
        <p class="text-3xl font-extrabold">{{ count }}</p>
        <p class="text-[#4a2204] font-semibold">{{ detail }}</p>
      </div>
      <Icon :icon="icon" class="text-3xl text-[#4a2204]" />
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";

defineProps({
  count: [String, Number],
  detail: String,
  icon: String,
});
</script>