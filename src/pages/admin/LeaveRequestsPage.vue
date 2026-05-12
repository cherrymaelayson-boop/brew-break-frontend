<template>
  <div class="space-y-6 font-mono">
    <!-- TABS -->
    <div class="flex gap-3 mb-5">
      <button
        v-for="tab in ['Pending', 'History']"
        :key="tab"
        @click="activeTab = tab"
        class="px-4 py-2 rounded-md font-semibold"
        :class="
          activeTab === tab
            ? 'bg-[#d6ba73] text-black'
            : 'bg-[#4a2204] text-white'
        "
      >
        {{ tab }}
      </button>
    </div>

    <!-- TABLE -->
    <div class="bg-[#4a2204] rounded-xl p-5 overflow-x-auto">
      <h1 class="text-xl text-white font-bold mb-5">
        List of All Requests and History
      </h1>

      <p v-if="loading" class="text-center text-gray-500">Loading...</p>

      <p
        v-else-if="displayedLeaves.length === 0"
        class="text-center text-gray-500 italic"
      >
        No {{ activeTab.toLowerCase() }} leave requests.
      </p>

      <table v-else class="min-w-full text-white">
        <thead>
          <tr class="border-b border-gray-600 text-gray-600">
            <th class="px-4 py-2 text-left">Employee</th>
            <th class="px-4 py-2 text-left">Leave Type</th>
            <th class="px-4 py-2 text-left">Start Date</th>
            <th class="px-4 py-2 text-left">End Date</th>
            <th class="px-4 py-2 text-left">Reason</th>
            <th class="px-4 py-2 text-left">Status</th>
            <th
              v-if="activeTab === 'Pending'"
              class="px-4 py-2 text-left"
            >
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(leave, index) in displayedLeaves"
            :key="leave.id"
            class="border-b border-gray-700"
          >
            <td class="px-4 py-3 flex items-center gap-2">
              <span
                class="w-12 h-12 rounded-full flex items-center justify-center
                       text-white font-bold text-lg"
                :style="{ backgroundColor: getAvatarColor(index) }"
              >
                {{ getInitials(getEmployeeName(leave.user_id)) }}
              </span>
              {{ getEmployeeName(leave.user_id) }}
            </td>

            <td class="px-4 py-2">{{ leave.leave_type }}</td>

            <td class="px-4 py-2">
              {{ formatDate(leave.start_date) }}
            </td>

            <td class="px-4 py-2">
              {{ formatDate(leave.end_date) }}
            </td>

            <td class="px-4 py-2">{{ leave.reason }}</td>

            <td
              class="px-4 py-2 font-semibold"
              :class="statusColors[leave.status] || 'bg-gray-200 text-gray-800'"
            >
              {{ leave.status }}
            </td>

            <td
              v-if="activeTab === 'Pending'"
              class="px-4 py-2 flex gap-2"
            >
              <button
                @click="handleStatusChange(leave.id, 'Approved')"
                class="px-2 py-1 rounded-md bg-green-200 text-green-600"
              >
                Approve
              </button>

              <button
                @click="handleStatusChange(leave.id, 'Rejected')"
                class="px-2 py-1 rounded-md bg-red-400 text-white"
              >
                Reject
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import moment from "moment";
import { toast } from "vue-hot-toast";

/* Services */
import {
  getAllLeaves,
  updateLeaveStatus,
} from "../../services/requestService";
import { getAllEmployees } from "../../services/employeeService";

/* Utils */
import { getInitials, getAvatarColor } from "../../utils/getInitials";

/* State */
const leaves = ref([]);
const employees = ref([]);
const loading = ref(true);
const activeTab = ref("Pending");

/* Fetch data */
const fetchData = async () => {
  try {
    const [leavesData, employeesData] = await Promise.all([
      getAllLeaves(),
      getAllEmployees(),
    ]);
    leaves.value = leavesData;
    employees.value = employeesData;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchData);

/* Update leave status */
const handleStatusChange = async (leaveId, newStatus) => {
  try {
    const updated = await updateLeaveStatus(leaveId, { status: newStatus });
    leaves.value = leaves.value.map((l) =>
      l.id === leaveId ? { ...l, status: updated.status } : l
    );
    toast.success(`Leave ${newStatus}`);
  } catch (err) {
    console.error(err);
    toast.error("Failed to update status");
  }
};

/* Status colors */
const statusColors = {
  Pending: "bg-yellow-100 text-yellow-500",
  Approved: "bg-green-100 text-green-500",
  Rejected: "bg-red-100 text-red-500",
};

/* Filtered leaves */
const displayedLeaves = computed(() =>
  leaves.value.filter((leave) =>
    activeTab.value === "Pending"
      ? leave.status === "Pending"
      : leave.status !== "Pending"
  )
);

/* Helpers */
const getEmployeeName = (userId) => {
  const emp = employees.value.find((e) => e.id === userId);
  return emp?.name || "Unknown";
};

const formatDate = (date) =>
  moment(date).format("MMM DD, YYYY");
</script>
