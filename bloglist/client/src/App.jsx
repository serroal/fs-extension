import { useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useMatch,
  useLocation,
} from "react-router-dom";
import { Container, AppBar, Toolbar, Button, Typography } from "@mui/material";
import Notification from "./components/Notification";
import BlogForm from "./components/BlogForm";
import LoginForm from "./components/LoginForm";
import BlogList from "./components/BlogList";
import Blog from "./components/Blog";
import User from "./components/User";
import UserList from "./components/UserList";
import ErrorBoundary from "./components/ErrorBoundary";
import { useBlogs } from "./stores/blogs";
import { useBlogsActions } from "./stores/blogs";
import { useUserActions } from "./stores/user";
import { useUser, useUsers } from "./stores/user";

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { initialize } = useBlogsActions();
  const blogs = useBlogs();
  const { getLoggedUser, logout } = useUserActions();
  const loggedUser = useUser();
  const users = useUsers();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    getLoggedUser();
  }, [getLoggedUser]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const blogMatch = useMatch("/blogs/:id");
  const blog = blogMatch
    ? blogs.find((blog) => blog.id === blogMatch.params.id)
    : null;

  const userMatch = useMatch("/users/:id");
  const user = userMatch
    ? users.find((user) => user.id === userMatch.params.id)
    : null;

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <Button color="inherit" component={Link} to="/">
            blogs
          </Button>
          {loggedUser && (
            <Button color="inherit" component={Link} to="/users">
              users
            </Button>
          )}
          {loggedUser && (
            <Button color="inherit" component={Link} to="/create">
              new blog
            </Button>
          )}
          {loggedUser ? (
            <Button color="inherit" onClick={handleLogout}>
              logout
            </Button>
          ) : (
            <Button color="inherit" component={Link} to="/login">
              login
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Notification />
      <ErrorBoundary key={location.pathname}>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/create" element={<BlogForm />} />
          <Route path="/blogs/:id" element={<Blog blog={blog} />} />
          <Route path="/" element={<BlogList />} />
          <Route path="/users/:id" element={<User user={user} />} />
          <Route path="/users" element={<UserList />} />
          <Route
            path="*"
            element={
              <div>
                <h2>404 - Page not found</h2>
              </div>
            }
          />
        </Routes>
      </ErrorBoundary>
    </Container>
  );
};

export default App;
