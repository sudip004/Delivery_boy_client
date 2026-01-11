import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios from "axios";

const API = import.meta.env.VITE_BASE_URL_SERVER;

const UserStore = create(
  persist(
    (set) => ({
      user: null,
      loading: false,
      error: null,

      /* =====================
         LOGIN
         ===================== */
      login: async ({ email, password }) => {
        try {
          set({ loading: true, error: null });

          const res = await axios.post(
            `${API}/login`,
            { email, password },
            { withCredentials: true }
          );

          set({ user: res.data.user, loading: false });
          return true;
        } catch (err) {
          set({
            error: err.response?.data?.message || "Login failed",
            loading: false,
          });
          return false;
        }
      },

      /* =====================
         SIGNUP
         ===================== */
      signup: async ({ name, email, phone, password, vehicleNumber }) => {
        try {
          set({ loading: true, error: null });

          await axios.post(`${API}/delivery-signup`, {
            name,
            email,
            phone,
            password,
            vehicleNumber,
          });

          set({ loading: false });
          return true;
        } catch (err) {
          set({
            error: err.response?.data?.message || "Signup failed",
            loading: false,
          });
          return false;
        }
      },

      /* =====================
         FETCH USER (/me)
         ===================== */
      fetchUser: async () => {
        try {
          const res = await axios.get(`${API}/api/me`, {
            withCredentials: true,
          });
          set({ user: res.data.user });
        } catch {
          set({ user: null });
        }
      },

      /* =====================
         LOGOUT
         ===================== */
      logout: async () => {
        await axios.post(`${API}/logout`, {}, { withCredentials: true });
        set({ user: null });
      },
    }),
    {
      name: "user-deliveryBoy-storage",
      partialize: (state) => ({ user: state.user }), // persist only user
    }
  )
);

export default UserStore;
