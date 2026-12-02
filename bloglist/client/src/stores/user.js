import { create } from "zustand";
import blogService from "../services/blogs";
import loginService from "../services/login";
import userService from "../services/users";

const useUserStore = create((set) => ({
  loggedUser: null,
  users: [],
  actions: {
    getUsers: async () => {
      const users = await userService.getAll();
      set(() => ({ users }));
    },
    login: async ({ username, password }) => {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("loggedBloglistUser", JSON.stringify(user));
      blogService.setToken(user.token);
      set(() => ({ loggedUser: user }));
    },
    logout: async () => {
      set(() => ({ loggedUser: null }));
      blogService.setToken(null);
      window.localStorage.clear();
    },
    getLoggedUser: () => {
      const loggedUserJSON = window.localStorage.getItem("loggedBloglistUser");
      if (loggedUserJSON) {
        const user = JSON.parse(loggedUserJSON);
        blogService.setToken(user.token);
        set(() => ({ loggedUser: user }));
      }
    },
  },
}));

export const useUser = () => useUserStore((state) => state.loggedUser);
export const useUsers = () => useUserStore((state) => state.users);
export const useUserActions = () => useUserStore((state) => state.actions);
