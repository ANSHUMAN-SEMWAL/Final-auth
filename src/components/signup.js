import { useState } from "react";
import "./auth.css";

function Signup({ switchToLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("SIGNUP:", formData);
  };

  return (
    <div className="container">
      <div className="left">
        <h1>Join Us at TaleTeller</h1>
        <p>Create an account and start your Writing journey with us.</p>
      </div>

      <div className="right">
        <h2>Sign Up</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Create Account</button>
        </form>

        <p className="switch">
          Already have an account?{" "}
          <span
            style={{ cursor: "pointer" }}
            onClick={switchToLogin}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
