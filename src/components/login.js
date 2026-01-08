import { useState } from "react";
import "./auth.css";

function Login({ switchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("LOGIN:", email, password);
  };

  return (
    <div className="container">
      <div className="left">
        <h1>Welcome Back!</h1>
        <p>Login to continue accessing your dashboard.</p>
      </div>

      <div className="right">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="switch">
          Don’t have an account?{" "}
          <span
            style={{ cursor: "pointer" }}
            onClick={switchToSignup}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
