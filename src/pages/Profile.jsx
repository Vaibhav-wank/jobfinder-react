import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaBriefcase,
  FaEdit,
} from "react-icons/fa";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  if (!user) {
    return (
      <div className="profile-login">
        <h2>Please Login</h2>

        <p>
          You need to login to view your profile.
        </p>

        <Link to="/login">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="profile-page">

      <div className="profile-container">

        {/* Profile Header */}

        <div className="profile-header">

          <div className="profile-avatar">
            <FaUserCircle />
          </div>

          <div className="profile-header-info">

            <h1>{user.name}</h1>

            <p>
              {user.accountType === "employer"
                ? "Employer"
                : "Job Seeker"}
            </p>

          </div>

          <button className="edit-profile-btn">
            <FaEdit />
            Edit Profile
          </button>

        </div>

        {/* Profile Information */}

        <div className="profile-content">

          <div className="profile-card">

            <h2>Personal Information</h2>

            <div className="profile-info">

              <div className="profile-info-item">

                <FaUserCircle />

                <div>
                  <small>Full Name</small>
                  <strong>{user.name}</strong>
                </div>

              </div>

              <div className="profile-info-item">

                <FaEnvelope />

                <div>
                  <small>Email Address</small>
                  <strong>{user.email}</strong>
                </div>

              </div>

              <div className="profile-info-item">

                <FaPhone />

                <div>
                  <small>Phone Number</small>
                  <strong>{user.phone}</strong>
                </div>

              </div>

              <div className="profile-info-item">

                <FaBriefcase />

                <div>
                  <small>Account Type</small>

                  <strong>
                    {user.accountType === "employer"
                      ? "Employer"
                      : "Job Seeker"}
                  </strong>

                </div>

              </div>

            </div>

          </div>

          {/* Quick Actions */}

          <div className="profile-card">

            <h2>Quick Actions</h2>

            <div className="profile-actions">

              <Link to="/jobs">
                <FaBriefcase />
                Browse Jobs
              </Link>

              <Link to="/applications">
                View My Applications
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;