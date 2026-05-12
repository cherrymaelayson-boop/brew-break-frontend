<template>
  <div class="space-y-6 font-mono">
    <!-- SUMMARY CARDS -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 tracking-widest"
    >
      <BaseCards
        v-for="c in cards"
        :key="c.title"
        :count="c.value"
        :detail="c.title"
        :icon="c.icon"
      />
    </div>

    <!-- ATTENDANCE TABLE -->
    <div class="bg-[#4a2204] rounded-xl p-5 overflow-x-auto">
      <!-- Header -->
      <div class="flex justify-between mb-5">
        <h1 class="text-xl text-white font-bold">Daily Attendance</h1>

        <div class="flex gap-3">
          <input
            type="date"
            v-model="selectedDate"
            class="p-2 rounded-md text-black bg-[#d6ba73]"
          />

          <select
            v-model="statusFilter"
            class="p-2 rounded-md text-black bg-[#d6ba73]"
          >
            <option>All</option>
            <option>Present</option>
            <option>Present (Late)</option>
            <option>Absent</option>
          </select>

          <input
            type="text"
            placeholder="Search by name"
            v-model="search"
            class="p-2 rounded-md text-black bg-[#d6ba73]"
          />
        </div>
      </div>

      <!-- Table -->
      <table class="min-w-full text-white">
        <thead>
          <tr class="border-b border-gray-600 text-gray-400">
            <th class="px-4 py-2 text-left">Staff Name</th>
            <th class="px-4 py-2 text-left">Check-in</th>
            <th class="px-4 py-2 text-left">Check-out</th>
            <th class="px-4 py-2 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="item in filteredAttendance"
            :key="item.id"
            class="border-b border-gray-700"
          >
            <td class="px-4 py-3">{{ item.name }}</td>
            <td class="px-4 py-3">{{ item.check_in }}</td>
            <td class="px-4 py-3">{{ item.check_out }}</td>
            <td
              class="px-4 py-3 font-semibold"
              :class="
                item.status.startsWith('Absent')
                  ? 'text-red-500'
                  : item.status.includes('Late')
                  ? 'text-yellow-400'
                  : 'text-green-400'
              "
            >
              {{ item.status }}
            </td>
          </tr>

          <tr v-if="filteredAttendance.length === 0">
            <td
              colspan="4"
              class="px-4 py-6 text-center text-gray-400 italic"
            >
              No records found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";

/* Components */
import BaseCards from "../../components/commons/BaseCards.vue";

/* Services */
import { getAllEmployees } from "../../services/employeeService";
import { getAttendanceToday } from "../../services/attendanceService";

/* State */
const search = ref("");
const statusFilter = ref("All");
const selectedDate = ref(new Date().toISOString().split("T")[0]);

const stats = ref({
  totalStaff: 0,
  present: 0,
  absent: 0,
  late: 0,
});

const attendanceList = ref([]);
const employees = ref([]);

/* Fetch dashboard data */
const fetchDashboard = async () => {
  const employeesData = await getAllEmployees();
  const attendanceData = await getAttendanceToday(selectedDate.value);

  employees.value = employeesData;
  attendanceList.value = attendanceData;

  const presentCount = attendanceData.length;
  const totalStaff = employeesData.length;
  const absentCount = totalStaff - presentCount;
  const lateCount = attendanceData.filter(
    (a) => a.check_in > "08:00:00"
  ).length;

  stats.value = {
    totalStaff,
    present: presentCount,
    absent: absentCount,
    late: lateCount,
  };
};

onMounted(fetchDashboard);
watch(selectedDate, fetchDashboard);

/* Cards data */
const cards = computed(() => [
  {
    title: "Total Staff",
    value: stats.value.totalStaff,
    icon: "mdi:account-group",
  },
  {
    title: "Present Today",
    value: stats.value.present,
    icon: "mdi:check-circle",
  },
  {
    title: "Absent Today",
    value: stats.value.absent,
    icon: "mdi:close-circle",
  },
  {
    title: "Late Today",
    value: stats.value.late,
    icon: "mdi:clock-alert",
  },
]);

/* Attendance mapping */
const todayAttendanceList = computed(() =>
  employees.value.map((emp) => {
    const record = attendanceList.value.find(
      (a) => a.user_id === emp.id
    );

    let status = "Absent";

    if (record) {
      status = "Present";
      if (record.check_in > "08:00:00") {
        status += " (Late)";
      }
    }

    return {
      id: emp.id,
      name: emp.name,
      check_in: record?.check_in || "-",
      check_out: record?.check_out || "-",
      status,
    };
  })
);

/* Filtered list */
const filteredAttendance = computed(() =>
  todayAttendanceList.value.filter((item) => {
    const matchesName = item.name
      .toLowerCase()
      .includes(search.value.toLowerCase());

    const matchesStatus =
      statusFilter.value === "All"
        ? true
        : item.status === statusFilter.value;

    return matchesName && matchesStatus;
  })
);
</script>
