<template>
  <div class="font-mono">
    <h1
      class="w-full text-white font-extrabold text-xl text-center mb-5
             border-b border-white pb-2"
    >
      Submit and Manage your Leave Requests
    </h1>

    <div class="flex flex-col lg:flex-row gap-6">
      <!-- SUBMIT FORM -->
      <div class="bg-[#d6ba73] p-6 rounded-lg shadow-md lg:w-1/3">
        <h2 class="font-bold text-lg mb-4 text-gray-800">
          Submit a Leave Request
        </h2>

        <!-- Leave Type -->
        <label class="block mb-1 font-semibold text-white">Leave Type</label>
        <select
          v-model="form.leave_type"
          class="w-full mb-3 px-3 py-2 bg-[#a66a30] text-white rounded-md
                 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          <option value="" disabled>Select Leave Type</option>
          <option value="Vacation Leave">Vacation Leave</option>
          <option value="Sick Leave">Sick Leave</option>
          <option value="Family Leave">Family Leave</option>
          <option value="Maternity Leave">Maternity Leave</option>
          <option value="Personal Leave">Personal Leave</option>
        </select>

        <!-- Start & End Date -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div>
            <label class="block mb-1 font-semibold text-white">Start Date</label>
            <input
              type="date"
              v-model="form.start_date"
              class="w-full px-3 py-2 bg-[#a66a30] text-white rounded-md
                     focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label class="block mb-1 font-semibold text-white">End Date</label>
            <input
              type="date"
              v-model="form.end_date"
              class="w-full px-3 py-2 bg-[#a66a30] text-white rounded-md
                     focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>
        </div>

        <!-- Reason -->
        <label class="block mb-1 font-semibold text-white">Reason</label>
        <textarea
          v-model="form.reason"
          placeholder="Enter your reason here..."
          class="w-full px-3 py-2 bg-[#a66a30] text-white rounded-md
                 focus:outline-none focus:ring-2 focus:ring-yellow-400
                 mb-4 resize-none"
        />

        <button
          @click="handleSubmit"
          class="w-full bg-[#4a2204] cursor-pointer text-white
                 font-bold py-2 px-4 rounded-md transition-colors"
        >
          Submit Leave
        </button>
      </div>

      <!-- LEAVE REQUEST LIST -->
      <div class="p-5 bg-[#4a2204] w-full max-w-3xl rounded-lg">
        <div class="h-[70vh] overflow-y-auto">
          <p v-if="loading" class="text-center text-gray-500">
            Loading...
          </p>

          <p
            v-else-if="leaves.length === 0"
            class="text-center text-gray-500 italic"
          >
            No leave requests yet.
          </p>

          <div v-else class="space-y-4">
            <div
              v-for="leave in leaves"
              :key="leave.id"
              class="p-4 bg-[#a66a30] rounded-xl shadow-md
                     flex flex-col sm:flex-row justify-between
                     items-start sm:items-center"
            >
              <div class="mb-2 sm:mb-0">
                <p class="font-bold text-white text-lg">
                  {{ leave.leave_type }}
                </p>
                <p class="text-white">
                  {{ formatDate(leave.start_date) }} -
                  {{ formatDate(leave.end_date) }}
                </p>
                <p class="text-white mt-1">
                  Reason: {{ leave.reason }}
                </p>
              </div>

              <span
                class="mt-2 sm:mt-0 px-3 py-1 rounded-full font-semibold"
                :class="statusColors[leave.status] || 'bg-gray-200 text-gray-800'"
              >
                {{ leave.status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import moment from "moment";
import { toast } from "vue-hot-toast";

import { useAuthStore } from "../../stores/useAuthStore";
import {
  getLeavesByEmployee,
  submitLeave,
} from "../../services/fileLeaveService";

/* Store */
const auth = useAuthStore();
const userId = auth.id;

/* State */
const leaves = ref([]);
const loading = ref(true);

const form = ref({
  leave_type: "",
  start_date: "",
  end_date: "",
  reason: "",
  status: "Pending",
});

/* Status color map */
const statusColors = {
  Pending: "bg-yellow-100 text-yellow-500",
  Approved: "bg-green-100 text-green-500",
  Rejected: "bg-red-100 text-red-500",
};

/* Fetch leaves */
const fetchLeaves = async () => {
  if (!userId) return;

  try {
    const data = await getLeavesByEmployee(userId);
    leaves.value = data;
  } catch (err) {
    console.error("Failed to fetch leaves:", err);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchLeaves);

/* Submit leave */
const handleSubmit = async () => {
  try {
    const payload = {
      user_id: String(userId),
      ...form.value,
    };

    const created = await submitLeave(payload);
    leaves.value.unshift(created);

    toast.success("Leave request submitted!");

    form.value = {
      leave_type: "",
      start_date: "",
      end_date: "",
      reason: "",
      status: "Pending",
    };
  } catch (err) {
    console.error("Leave request failed:", err);
    toast.error("Failed to submit leave request.");
  }
};

/* Date formatter */
const formatDate = (date) => {
  return moment(date).format("MMM DD, YYYY");
};
</script>
