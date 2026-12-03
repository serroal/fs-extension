import { create } from "zustand";
import blogService from "../services/blogs";
import loginService from "../services/login";
import userService from "../services/users";
import persistentUserService from "../services/persistentUser";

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
      persistentUserService.saveUser(user);
      blogService.setToken(user.token);
      set(() => ({ loggedUser: user }));
    },
    logout: async () => {
      set(() => ({ loggedUser: null }));
      blogService.setToken(null);
      persistentUserService.removeUser();
    },
    getLoggedUser: () => {
      const user = persistentUserService.getUser();
      if (user) {
        blogService.setToken(user.token);
        set(() => ({ loggedUser: user }));
      }
    },
  },
}));

export const useUser = () => useUserStore((state) => state.loggedUser);
export const useUsers = () => useUserStore((state) => state.users);
export const useUserActions = () => useUserStore((state) => state.actions);
