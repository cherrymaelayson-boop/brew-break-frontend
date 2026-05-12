<template>
  <div class="font-mono">
    <!-- HEADER -->
    <div class="flex justify-between items-center mb-5 border-b border-white">
      <h1 class="w-full text-white font-extrabold text-xl pb-2">
        View your Profile and Monthly Salary
      </h1>

      <!-- Month Filter -->
      <div class="flex items-center gap-2 pb-1">
        <label class="text-sm font-bold text-white">Month:</label>
        <select
          v-model="selectedMonth"
          class="px-4 py-2 border rounded-lg bg-[#d6ba73]
                 shadow-sm focus:outline-none focus:ring-2
                 focus:ring-[#d6ba73]"
        >
          <option
            v-for="month in monthOptions"
            :key="month.value"
            :value="month.value"
          >
            {{ month.label }}
          </option>
        </select>
      </div>
    </div>

    <!-- PROFILE + SALARY -->
    <div class="rounded-xl overflow-hidden mb-8 grid grid-cols-1 md:grid-cols-2 shadow-lg">
      <!-- LEFT – SALARY -->
      <div class="bg-[#d6ba73] p-8 flex flex-col justify-between">
        <div>
          <h2 class="text-xl font-extrabold mb-4">Net Salary</h2>

          <p class="text-5xl font-extrabold text-[#4a2c16]">
            ₱{{ stats.netSalary.toFixed(2) }}
          </p>

          <p class="mt-4 text-md font-semibold">
            Next Pay Date:
            <span class="font-bold">{{ nextPayDate }}</span>
          </p>
        </div>

        <div class="mt-6 space-y-2 text-sm font-semibold">
          <p>Daily Rate: ₱{{ DAILY_RATE.toFixed(2) }}</p>
          <p>Late Penalty / Hour: ₱{{ LATE_PENALTY_PER_HOUR.toFixed(2) }}</p>
        </div>
      </div>

      <!-- RIGHT – USER INFO -->
      <div class="bg-[#4a2c16] text-white p-8 grid gap-6">
        <div>
          <p class="text-sm opacity-80">Name</p>
          <p class="text-2xl font-extrabold">{{ userName }}</p>
        </div>

        <div>
          <p class="text-sm opacity-80">Email</p>
          <p class="font-bold underline">{{ userEmail }}</p>
        </div>

        <div v-if="dateStarted">
          <p class="text-sm opacity-80">Date Started</p>
          <p class="font-bold">
            {{ formatDate(dateStarted) }}
          </p>
        </div>
      </div>
    </div>

    <!-- ATTENDANCE STATS -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div class="bg-[#a66a30] p-4 rounded-lg shadow-md">
        <p class="text-white text-sm">Days Present</p>
        <p class="text-xl font-extrabold text-white">
          {{ stats.present }} day/s
        </p>
      </div>

      <div class="bg-[#a66a30] p-4 rounded-lg shadow-md">
        <p class="text-white text-sm">Days Absent</p>
        <p class="text-xl font-extrabold text-white">
          {{ stats.absent }} day/s
        </p>
      </div>

      <div class="bg-[#a66a30] p-4 rounded-lg shadow-md">
        <p class="text-white text-sm">Late Hours</p>
        <p class="text-xl font-extrabold text-white">
          {{ stats.lateHours }} hour/s
        </p>
      </div>

      <div class="bg-[#a66a30] p-4 rounded-lg shadow-md">
        <p class="text-white text-sm">Hours Worked</p>
        <p class="text-xl font-extrabold text-white">
          {{ stats.hoursWorked }} hour/s
        </p>
      </div>

      <div class="bg-[#a66a30] p-4 rounded-lg shadow-md">
        <p class="text-white text-sm">Late Hour Deductions</p>
        <p class="text-xl font-extrabold text-white">
          ₱{{ stats.lateDeduction }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import moment from "moment";
import { toast } from "vue-hot-toast";

import { useAuthStore } from "../../stores/useAuthStore";
import { getAttendanceByUser } from "../../services/attendanceService";
import {
  calculateAttendanceStats,
  DAILY_RATE,
  LATE_PENALTY_PER_HOUR,
} from "../../utils/salaryCounter";

/* Store */
const auth = useAuthStore();
const userId = auth.id;
const userName = auth.user?.name;
const userEmail = auth.user?.email;

/* State */
const attendance = ref([]);
const selectedMonth = ref(moment().format("YYYY-MM"));
const dateStarted = ref(null);

/* Fetch attendance */
const fetchAttendance = async () => {
  if (!userId) return;

  try {
    const records = await getAttendanceByUser(userId);
    attendance.value = records;

    if (records.length > 0) {
      const earliest = records.reduce((earliest, record) =>
        moment(record.date).isBefore(moment(earliest))
          ? record.date
          : earliest,
        records[0].date
      );
      dateStarted.value = earliest;
    }
  } catch (error) {
    console.error("Error fetching attendance:", error);
    toast.error("Failed to load attendance data");
  }
};

onMounted(fetchAttendance);

/* Month options */
const monthOptions = computed(() => {
  if (!dateStarted.value) {
    return [
      {
        value: moment().format("YYYY-MM"),
        label: moment().format("MMMM YYYY"),
      },
    ];
  }

  const months = [];
  let current = moment(dateStarted.value).startOf("month");
  const end = moment();

  while (current.isSameOrBefore(end, "month")) {
    months.push({
      value: current.format("YYYY-MM"),
      label: current.format("MMMM YYYY"),
    });
    current.add(1, "month");
  }

  return months.reverse();
});

/* Salary stats */
const stats = computed(() =>
  calculateAttendanceStats(
    attendance.value,
    selectedMonth.value,
    dateStarted.value
  )
);

/* Next pay date */
const nextPayDate = computed(() => {
  const today = moment();
  let payDate = moment(`${today.year()}-${today.month() + 1}-25`);
  if (today.isAfter(payDate)) payDate = payDate.add(1, "month");
  return payDate.format("YYYY-MM-DD");
});

/* Date formatter */
const formatDate = (date) => moment(date).format("MMMM DD, YYYY");
</script>
