<template>
  <div class="min-h-screen font-mono">
    <!-- HEADER -->
    <div class="flex justify-between items-center mb-5 border-b border-white">
      <h1 class="w-full text-white font-extrabold text-xl pb-2">Manage Staff's Payrolls</h1>

      <!-- Month Selector -->
      <div class="mb-1 flex items-center gap-4">
        <label class="text-lg text-white font-semibold">Month:</label>
        <input
          type="month"
          v-model="selectedMonth"
          class="px-4 py-2 border bg-[#d6ba73] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d6ba73]"
        />
      </div>
    </div>

    <!-- SUMMARY CARDS -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5 tracking-widest mb-8">
      <Cards :count="totalStaff.toString()" detail="TOTAL STAFF" icon="mdi:account-group" />

      <Cards :count="`₱${totalPayroll}`" detail="TOTAL PAYROLL" icon="mdi:cash-multiple" />
    </div>

    <!-- LOADING -->
    <div v-if="loading" class="text-center py-12">
      <p class="text-lg text-gray-600">Loading employee data...</p>
    </div>

    <!-- EMPLOYEE PAYROLL -->
    <div
      v-else-if="employees.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 w-full"
    >
      <div
        v-for="(employee, index) in employees"
        :key="employee.id"
        class="bg-[#d6ba73] rounded-xl shadow-lg overflow-hidden"
      >
        <!-- HEADER -->
        <div class="bg-amber-800/50 p-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div
              class="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
              :style="{ backgroundColor: getAvatarColor(index) }"
            >
              {{ getInitials(employee.name) }}
            </div>

            <span class="text-white font-semibold text-lg">
              {{ employee.name }}
            </span>
          </div>

          <div class="bg-green-200 text-green-500 px-3 py-1 rounded-lg font-bold text-sm">
            ₱{{ formatMoney(employee.salary) }}
          </div>
        </div>

        <!-- STATS -->
        <div class="grid grid-cols-4 gap-0">
          <div class="bg-amber-800 p-4 text-center border-r border-amber-700">
            <p class="text-amber-200 text-xs mb-1">Present</p>
            <p class="text-white text-2xl font-bold">
              {{ employee.present }}
            </p>
          </div>

          <div class="bg-amber-800 p-4 text-center border-r border-amber-700">
            <p class="text-amber-200 text-xs mb-1">Absent</p>
            <p class="text-white text-2xl font-bold">
              {{ employee.absent }}
            </p>
          </div>

          <div class="bg-amber-800 p-4 text-center border-r border-amber-700">
            <p class="text-amber-200 text-xs mb-1">Late Hrs</p>
            <p class="text-white text-2xl font-bold">
              {{ employee.lateHours }}
            </p>
          </div>

          <div class="bg-amber-800 p-4 text-center">
            <p class="text-amber-200 text-xs mb-1">Deduction</p>
            <p class="text-white text-xl font-bold">₱{{ employee.lateDeduction || 0 }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- EMPTY STATE -->
    <div v-else class="text-center py-12">
      <p class="text-lg text-gray-600">No employees found.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import moment from "moment";
import { toast } from "vue-hot-toast";

/* Components */
import Cards from "../../components/commons/BaseCards.vue";

/* Services */
import { employeesList } from "../../services/auth";
import { getMonthlyAttendance } from "../../services/attendanceService";

/* Utils */
import { getInitials, getAvatarColor } from "../../utils/getInitials";
import { calculateAttendanceStats } from "../../utils/salaryCounter";

/* State */
const employees = ref([]);
const loading = ref(true);
const selectedMonth = ref(moment().format("YYYY-MM"));
const totalStaff = ref(0);
const totalPayroll = ref("0.00");

/* Fetch payroll data */
const fetchData = async () => {
  loading.value = true;
  try {
    const [employeesData, attendanceData] = await Promise.all([
      employeesList(),
      getMonthlyAttendance(selectedMonth.value),
    ]);

    const attendanceByUser = {};
    attendanceData.forEach((record) => {
      if (!attendanceByUser[record.user_id]) {
        attendanceByUser[record.user_id] = [];
      }
      attendanceByUser[record.user_id].push(record);
    });

    const mergedData = employeesData.map((employee) => {
      const userAttendance = attendanceByUser[employee.id] || [];

      const stats = calculateAttendanceStats(
        userAttendance,
        selectedMonth.value,
        employee.date_started,
      );

      return {
        id: employee.id,
        name: employee.name || "Unknown",
        email: employee.email || "",
        salary: stats.netSalary,
        present: stats.present,
        absent: stats.absent,
        lateHours: stats.lateHours,
        lateDeduction: stats.lateDeduction,
      };
    });

    employees.value = mergedData;
    totalStaff.value = employeesData.length;

    const payrollSum = mergedData.reduce((sum, emp) => sum + emp.salary, 0);

    totalPayroll.value = payrollSum.toFixed(2);
  } catch (error) {
    console.error("Error fetching data:", error);
    toast.error("Failed to load employee data");
  } finally {
    loading.value = false;
  }
};

/* Init */
onMounted(fetchData);

/* Refetch when month changes */
watch(selectedMonth, fetchData);

/* Helpers */
const formatMoney = (amount) =>
  amount.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
</script>
