<template>
  <div class="space-y-5 font-mono">
    <!-- Staff Table -->
    <div class="bg-[#4a2204] rounded-xl p-5 overflow-x-auto">
      <!-- Header & Search -->
      <div class="flex justify-between items-center mb-5">
        <h1 class="text-xl text-white font-bold">List of All Staff</h1>

        <input
          type="text"
          placeholder="Search by name"
          v-model="search"
          class="p-2 rounded-md text-black bg-[#d6ba73] w-full max-w-xs"
        />
      </div>

      <table class="min-w-full text-white">
        <thead>
          <tr class="border-b border-gray-600 text-gray-600">
            <th class="px-4 py-2 text-left">Name</th>
            <th class="px-4 py-2 text-left">Email</th>
            <th class="px-4 py-2 text-left">Role</th>
            <th class="px-4 py-2 text-left">Date Joined</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(emp, index) in filteredEmployees"
            :key="emp.id"
            class="border-b border-gray-700"
          >
            <td class="px-4 py-3 flex items-center gap-2">
              <span
                class="w-12 h-12 rounded-full flex items-center justify-center
                       text-white font-bold text-lg"
                :style="{ backgroundColor: getAvatarColor(index) }"
              >
                {{ getInitials(emp.name) }}
              </span>
              {{ emp.name }}
            </td>

            <td class="px-4 py-3">{{ emp.email }}</td>
            <td class="px-4 py-3">{{ emp.role }}</td>

            <td class="px-4 py-3">
              {{ formatDate(emp.created_at) }}
            </td>
          </tr>

          <!-- Empty State -->
          <tr v-if="filteredEmployees.length === 0">
            <td
              colspan="4"
              class="px-4 py-2 text-center text-gray-400"
            >
              No employees found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

/* Services */
import { getAllEmployees } from "../../services/employeeService";

/* Utils */
import { getInitials, getAvatarColor } from "../../utils/getInitials";

/* State */
const employees = ref([]);
const search = ref("");

/* Fetch employees */
const fetchEmployees = async () => {
  try {
    const data = await getAllEmployees();
    employees.value = data;
  } catch (error) {
    console.error("Failed to fetch employees:", error);
  }
};

onMounted(fetchEmployees);

/* Filtered list */
const filteredEmployees = computed(() =>
  employees.value.filter((emp) =>
    emp.name.toLowerCase().includes(search.value.toLowerCase())
  )
);

/* Date formatter */
const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
</script>
