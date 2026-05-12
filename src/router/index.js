import { createRouter, createWebHistory } from "vue-router";

/* Layouts */
import AuthLayout from "../layouts/AuthLayout.vue";
import MainLayout from "../layouts/MainLayout.vue";

/* Auth Pages */
import LoginPage from "../pages/auth/LoginPage.vue";
import RegisterPage from "../pages/auth/RegisterPage.vue";

/* Staff Pages */
import StaffDashboardsPage from "../pages/staff/StaffDashboardsPage.vue";
import StaffNotificationPage from "../pages/staff/StaffNotificationPage.vue";
import FileLeavePage from "../pages/staff/FileLeavePage.vue";
import StaffProfilePage from "../pages/staff/StaffProfilePage.vue";

/* Admin Pages */
import AdminDashboardsPage from "../pages/admin/AdminDashboardsPage.vue";
import StaffPayrollPage from "../pages/admin/StaffPayrollPage.vue";
import StaffListPage from "../pages/admin/StaffListPage.vue";
import LeaveRequestsPage from "../pages/admin/LeaveRequestsPage.vue";
import AdminNotificationPage from "../pages/admin/AdminNotificationPage.vue";

/* Store */
import { useAuthStore } from "../stores/useAuthStore";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    /* Root redirect */
    {
      path: "/",
      redirect: "/login",
    },

    /* Auth routes */
    {
      path: "/",
      component: AuthLayout,
      children: [
        {
          path: "login",
          component: LoginPage,
        },
        {
          path: "register",
          component: RegisterPage,
        },
      ],
    },

    /* Staff protected routes */
    {
      path: "/staff",
      component: MainLayout,
      beforeEnter: (to, from, next) => {
        const auth = useAuthStore();
        if (!auth.token || auth.role !== "staff") {
          next("/login");
        } else {
          next();
        }
      },
      children: [
        {
          path: "dashboard",
          component: StaffDashboardsPage,
        },
        {
          path: "notification",
          component: StaffNotificationPage,
        },
        {
          path: "leave-request",
          component: FileLeavePage,
        },
        {
          path: "profile",
          component: StaffProfilePage,
        },
      ],
    },

    /* Admin protected routes */
    {
      path: "/admin",
      component: MainLayout,
      beforeEnter: (to, from, next) => {
        const auth = useAuthStore();
        if (!auth.token || auth.role !== "admin") {
          next("/login");
        } else {
          next();
        }
      },
      children: [
        {
          path: "dashboard",
          component: AdminDashboardsPage,
        },
        {
          path: "payroll",
          component: StaffPayrollPage,
        },
        {
          path: "staffs",
          component: StaffListPage,
        },
        {
          path: "requests",
          component: LeaveRequestsPage,
        },
        {
          path: "notification",
          component: AdminNotificationPage,
        },
      ],
    },
  ],
});

export default router;
