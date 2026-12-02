import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import useUser from "../hooks/useUser";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useUser();

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      await login({ username, password });
    } catch {
      return;
    }

    setUsername("");
    setPassword("");
    navigate("/");
  };

  return (
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={handleLogin}>
        <div>
          <TextField
            label="username"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
            variant="standard"
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <TextField
            label="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            type="password"
            variant="standard"
          />
        </div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
          login
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
