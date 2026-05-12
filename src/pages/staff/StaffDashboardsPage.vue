<template>
  <div class="space-y-8">
    <!-- STAT CARDS -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <BaseCards
        v-for="c in cards"
        :key="c.id"
        :count="c.count"
        :detail="c.detail"
        :icon="c.icon"
      />
    </div>

    <!-- ATTENDANCE ACTIONS -->
    <div class="bg-[#d6ba73] p-6 rounded-xl">
      <h2 class="text-xl font-bold mb-4">Attendance Actions</h2>

      <div class="flex gap-4">
        <button
          @click="handleTimeIn"
          :disabled="!canTimeIn || loading"
          class="px-6 py-3 rounded-lg font-bold bg-green-400 disabled:opacity-50"
        >
          Time In
        </button>

        <button
          @click="handleTimeOut"
          :disabled="!canTimeOut || loading"
          class="px-6 py-3 rounded-lg font-bold bg-red-500 text-white disabled:opacity-50"
        >
          Time Out
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import moment from "moment";
import { toast } from "vue-hot-toast";

import BaseCards from "@/components/commons/BaseCards.vue";
import { useAuthStore } from "@/stores/useAuthStore";

import {
  getAttendanceByUser,
  timeInRequest,
  timeOutRequest,
} from "@/services/attendanceService";

import {
  getDaysPresent,
  getDaysAbsent,
  getHoursWorkedThisMonth,
} from "@/utils/attendanceCounter";

import { createNotification } from "@/services/notificationService";

/* STORE */
const auth = useAuthStore();
const userId = auth.id;

/* STATE */
const loading = ref(false);
const todayAttendance = ref(null);
const attendanceId = ref(null);
const records = ref([]);

const stats = ref({
  present: 0,
  absent: 0,
  hours: 0,
});

/* HELPERS */
const getDate = () => moment().format("YYYY-MM-DD");
const getTime = () => moment().format("HH:mm:ss");

/* CONDITIONS (EXACT SA REACT) */
const canTimeIn = computed(() => !todayAttendance.value);
const canTimeOut = computed(
  () => todayAttendance.value && !todayAttendance.value.check_out
);

/* CARDS */
const cards = computed(() => [
  {
    id: 1,
    count: stats.value.present,
    detail: "DAYS PRESENT",
    icon: "mdi:check-circle",
  },
  {
    id: 2,
    count: stats.value.absent,
    detail: "DAYS ABSENT",
    icon: "mdi:close-circle",
  },
  {
    id: 3,
    count: stats.value.hours,
    detail: "MONTHLY HOURS RENDERED",
    icon: "mdi:briefcase-clock",
  },
]);

/* FETCH ATTENDANCE (SAME AS REACT useEffect) */
const fetchAttendance = async () => {
  if (!userId) return;

  const data = await getAttendanceByUser(userId);
  records.value = data;

  const today = data.find((r) => r.date === getDate());
  if (today) {
    todayAttendance.value = today;
    attendanceId.value = today.id;
  } else {
    todayAttendance.value = null;
    attendanceId.value = null;
  }

  stats.value = {
    present: getDaysPresent(data),
    absent: getDaysAbsent(data),
    hours: getHoursWorkedThisMonth(data),
  };
};

onMounted(fetchAttendance);

/* TIME IN (EXACT REACT LOGIC) */
const handleTimeIn = async () => {
  loading.value = true;

  try {
    const created = await timeInRequest({
      user_id: Number(userId),
      date: getDate(),
      check_in: getTime(),
    });

    todayAttendance.value = created;
    attendanceId.value = created.id;

    toast.success("Time In recorded!");

    await createNotification({
      user_id: userId,
      notification_type: "attendance",
      status: "check_in",
    });

    await fetchAttendance();
  } catch (err) {
    console.error(err);
    toast.error("Error recording Time In.");
  } finally {
    loading.value = false;
  }
};

/* TIME OUT (EXACT REACT LOGIC) */
const handleTimeOut = async () => {
  if (!canTimeOut.value) {
    toast.error("Already timed out!");
    return;
  }

  loading.value = true;

  try {
    await timeOutRequest(attendanceId.value, {
      check_out: getTime(),
    });

    toast.success("Time Out recorded!");

    await createNotification({
      user_id: userId,
      notification_type: "attendance",
      status: "check_out",
    });

    await fetchAttendance();
  } catch (err) {
    console.error(err);
    toast.error("Error recording Time Out.");
  } finally {
    loading.value = false;
  }
};
</script>
