import { create } from "zustand";
import blogService from "../services/blogs";
import loginService from "../services/login";

const useUserStore = create((set) => ({
  user: null,
  actions: {
    login: async ({ username, password }) => {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("loggedBloglistUser", JSON.stringify(user));
      blogService.setToken(user.token);
      set(() => ({ user }));
    },
    logout: async () => {
      set(() => ({ user: null }));
      blogService.setToken(null);
      window.localStorage.clear();
    },
    getLoggedUser: () => {
      const loggedUserJSON = window.localStorage.getItem("loggedBloglistUser");
      if (loggedUserJSON) {
        const user = JSON.parse(loggedUserJSON);
        blogService.setToken(user.token);
        set(() => ({ user }));
      }
    },
  },
}));

export const useUser = () => useUserStore((state) => state.user);
export const useUserActions = () => useUserStore((state) => state.actions);
