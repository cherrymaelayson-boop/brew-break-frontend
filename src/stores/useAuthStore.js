import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    id: null,
    user: null,
    role: null,
    token: null,
  }),

  actions: {
    setUserId(id) {
      this.id = id;
    },
    setUser(user) {
      this.user = user;
    },
    setRole(role) {
      this.role = role;
    },
    setToken(token) {
      this.token = token;
    },
    logout() {
      this.id = null;
      this.user = null;
      this.role = null;
      this.token = null;
      localStorage.removeItem("auth");
    },
  },

  persist: true,
});
