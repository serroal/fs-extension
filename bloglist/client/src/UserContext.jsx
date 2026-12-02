import { createContext, useState, useEffect } from "react";
import loginService from "./services/login";
import blogService from "./services/blogs";
import useNotify from "./hooks/useNotify";

const UserContext = createContext();

export default UserContext;

export const UserContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const { showNotification } = useNotify();

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBloglistUser");
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      blogService.setToken(user.token);
      setUser(user);
    }
  }, []);

  const login = async ({ username, password }) => {
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("loggedBloglistUser", JSON.stringify(user));
      blogService.setToken(user.token);
      setUser(user);
    } catch {
      showNotification({
        text: "wrong username or password",
        type: "error",
      });
    }
  };

  const logout = () => {
    setUser(null);
    blogService.setToken(null);
    window.localStorage.clear();
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {props.children}
    </UserContext.Provider>
  );
};
