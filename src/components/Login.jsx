
import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    alert("Login form submitted successfully!");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="brand">
          <h1>Ride<span>Mate</span></h1>
          <p>Share your ride. Share your journey.</p>
        </div>

        <h2>Welcome Back!</h2>
        <p className="subtitle">
          Login to continue your journey.
        </p>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="password-option">
            <label>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              Show password
            </label>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        <p className="signup-text">
          Don't have an account? <a href="#signup">Sign Up</a>
        </p>

      </div>
    </div>
  );
}

export default Login;
