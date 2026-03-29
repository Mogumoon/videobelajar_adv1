import api from "./api";
import { mockAuth } from "./mockAuth";

const useMockApi = import.meta.env.VITE_USE_MOCK_API === "true";

export const authService = {
  login: async (email, password) => {
    const data = useMockApi
      ? await mockAuth.login(email, password)
      : (await api.post("/auth/login", { email, password })).data;

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  },

  register: async (userData) => {
    const data = useMockApi
      ? await mockAuth.register(userData)
      : (await api.post("/auth/register", userData)).data;

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};
