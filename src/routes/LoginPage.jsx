import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, selectAuth } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { showToast } from "../features/ui/uiSlice";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@nexsales.com");
  const [password, setPassword] = useState("123456");
  const dispatch = useDispatch();
  const auth = useSelector(selectAuth);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const resultAction = await dispatch(login({ email, password }));

    if (login.fulfilled.match(resultAction)) {
      dispatch(showToast({ type: "success", message: "Welcome to NexSales Dashboard!" }));
      navigate("/dashboard");
    } else {
      dispatch(showToast({ type: "error", message: auth.error || "Login failed" }));
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: "80px auto" }}>
      <h1>NexSales Admin Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Email
            <input
              aria-label="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Password
            <input
              aria-label="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        </div>
        <button type="submit" disabled={auth.status === "loading"}>
          {auth.status === "loading" ? "Logging in..." : "Login"}
        </button>
        {auth.error && <p style={{ color: "red" }}>{auth.error}</p>}
      </form>
    </div>
  );
}

