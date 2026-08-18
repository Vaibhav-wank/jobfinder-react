import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaBriefcase,
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    accountType: "jobseeker",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      alert("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      alert(
        "Password must be at least 6 characters."
      );
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(
      (user) =>
        user.email === formData.email
    );

    if (existingUser) {
      alert(
        "An account with this email already exists."
      );
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      accountType: formData.accountType,
    };

    const updatedUsers = [
      ...users,
      newUser,
    ];

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "user",
      JSON.stringify(newUser)
    );

    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    alert(
      "Account created successfully!"
    );

    if (
      formData.accountType === "employer"
    ) {
      navigate("/employer");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card register-card">

        <div className="auth-logo">
          <FaBriefcase />
        </div>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join JobFinder and find your dream job
        </p>

        <form onSubmit={handleSubmit}>

          {/* Name */}

          <div className="auth-form-group">

            <label>Full Name</label>

            <div className="auth-input">

              <FaUser />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* Email */}

          <div className="auth-form-group">

            <label>Email Address</label>

            <div className="auth-input">

              <FaEnvelope />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* Phone */}

          <div className="auth-form-group">

            <label>Phone Number</label>

            <div className="auth-input">

              <FaPhone />

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* Account Type */}

          <div className="auth-form-group">

            <label>Account Type</label>

            <div className="account-type">

              <label className="account-option">

                <input
                  type="radio"
                  name="accountType"
                  value="jobseeker"
                  checked={
                    formData.accountType ===
                    "jobseeker"
                  }
                  onChange={handleChange}
                />

                <span>
                  Job Seeker
                </span>

              </label>

              <label className="account-option">

                <input
                  type="radio"
                  name="accountType"
                  value="employer"
                  checked={
                    formData.accountType ===
                    "employer"
                  }
                  onChange={handleChange}
                />

                <span>
                  Employer
                </span>

              </label>

            </div>

          </div>

          {/* Password */}

          <div className="auth-form-group">

            <label>Password</label>

            <div className="auth-input">

              <FaLock />

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* Confirm Password */}

          <div className="auth-form-group">

            <label>Confirm Password</label>

            <div className="auth-input">

              <FaLock />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={
                  formData.confirmPassword
                }
                onChange={handleChange}
                required
              />

            </div>

          </div>

          <button
            type="submit"
            className="auth-submit"
          >
            Create Account
          </button>

        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <p className="auth-register">
          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;