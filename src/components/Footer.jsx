import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}

        <div className="footer-brand">

          <Link
            to="/"
            className="footer-logo"
          >
            <FaBriefcase />
            JobFinder
          </Link>

          <p>
            Find your dream job and build the career
            you've always wanted.
          </p>

          <div className="footer-socials">

            <a href="#facebook">
              <FaFacebookF />
            </a>

            <a href="#instagram">
              <FaInstagram />
            </a>

            <a href="#twitter">
              <FaTwitter />
            </a>

            <a href="#linkedin">
              <FaLinkedinIn />
            </a>

          </div>

        </div>

        {/* For Job Seekers */}

        <div className="footer-column">

          <h3>For Job Seekers</h3>

          <Link to="/jobs">
            Browse Jobs
          </Link>

          <Link to="/applications">
            My Applications
          </Link>

          <Link to="/profile">
            My Profile
          </Link>

          <Link to="/register">
            Create Account
          </Link>

        </div>

        {/* For Employers */}

        <div className="footer-column">

          <h3>For Employers</h3>

          <Link to="/employer">
            Employer Dashboard
          </Link>

          <Link to="/employer">
            Post a Job
          </Link>

          <Link to="/employer">
            Manage Jobs
          </Link>

        </div>

        {/* Company */}

        <div className="footer-column">

          <h3>Company</h3>

          <a href="#about">
            About Us
          </a>

          <a href="#contact">
            Contact Us
          </a>

          <a href="#privacy">
            Privacy Policy
          </a>

          <a href="#terms">
            Terms & Conditions
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 JobFinder. All rights reserved.
        </p>

        <p>
          Made for your next career opportunity.
        </p>

      </div>

    </footer>
  );
}

export default Footer;