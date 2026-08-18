import { Link } from "react-router-dom";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaBriefcase,
  FaCode,
  FaPalette,
  FaBullhorn,
  FaUsers,
  FaChartLine,
  FaArrowRight,
  FaBuilding,
  FaCheckCircle,
} from "react-icons/fa";

function Home() {
  const categories = [
    {
      icon: <FaCode />,
      title: "IT & Software",
      jobs: "2,450+ Jobs",
    },
    {
      icon: <FaPalette />,
      title: "Design",
      jobs: "850+ Jobs",
    },
    {
      icon: <FaBullhorn />,
      title: "Marketing",
      jobs: "1,200+ Jobs",
    },
    {
      icon: <FaUsers />,
      title: "Human Resources",
      jobs: "650+ Jobs",
    },
    {
      icon: <FaChartLine />,
      title: "Finance",
      jobs: "900+ Jobs",
    },
    {
      icon: <FaBriefcase />,
      title: "Sales",
      jobs: "1,500+ Jobs",
    },
  ];

  const featuredJobs = [
    {
      title: "Frontend Developer",
      company: "TechNova Solutions",
      location: "Pune, Maharashtra",
      type: "Full Time",
      salary: "₹5 - ₹8 LPA",
    },
    {
      title: "React JS Developer",
      company: "DigitalSphere",
      location: "Mumbai, Maharashtra",
      type: "Full Time",
      salary: "₹6 - ₹10 LPA",
    },
    {
      title: "UI/UX Designer",
      company: "Creative Minds",
      location: "Bangalore, Karnataka",
      type: "Full Time",
      salary: "₹4 - ₹7 LPA",
    },
  ];

  const companies = [
    "TechNova",
    "DigitalSphere",
    "CodeCraft",
    "MarketPro",
    "Creative Minds",
  ];

  return (
    <div className="home-page">

      {/* ================= HERO ================= */}

      <section className="home-hero">

        <div className="home-hero-content">

          <div className="hero-badge">
            <FaCheckCircle />
            <span>10,000+ New Jobs Added Every Month</span>
          </div>

          <h1>
            Find Your
            <span> Dream Job</span>
          </h1>

          <p>
            Discover thousands of opportunities from top
            companies and take the next step in your career.
          </p>

          {/* Search */}

          <div className="home-search">

            <div className="home-search-input">

              <FaSearch />

              <input
                type="text"
                placeholder="Job title, keyword or company"
              />

            </div>

            <div className="home-search-input">

              <FaMapMarkerAlt />

              <input
                type="text"
                placeholder="Location"
              />

            </div>

            <Link
              to="/jobs"
              className="home-search-btn"
            >
              <FaSearch />
              Search Jobs
            </Link>

          </div>

          <div className="popular-searches">

            <span>Popular:</span>

            <Link to="/jobs">
              React Developer
            </Link>

            <Link to="/jobs">
              Python Developer
            </Link>

            <Link to="/jobs">
              UI/UX Designer
            </Link>

            <Link to="/jobs">
              Marketing
            </Link>

          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="home-stats">

        <div className="home-stat">

          <strong>25K+</strong>

          <span>Active Jobs</span>

        </div>

        <div className="home-stat">

          <strong>12K+</strong>

          <span>Companies</span>

        </div>

        <div className="home-stat">

          <strong>50K+</strong>

          <span>Job Seekers</span>

        </div>

        <div className="home-stat">

          <strong>95%</strong>

          <span>Success Rate</span>

        </div>

      </section>

      {/* ================= CATEGORIES ================= */}

      <section className="home-section">

        <div className="section-heading">

          <div>

            <span className="section-label">
              EXPLORE OPPORTUNITIES
            </span>

            <h2>
              Browse Jobs by Category
            </h2>

            <p>
              Find the right opportunity in your field.
            </p>

          </div>

          <Link to="/jobs">
            View All Jobs
            <FaArrowRight />
          </Link>

        </div>

        <div className="category-grid">

          {categories.map((category, index) => (

            <Link
              to="/jobs"
              className="category-card"
              key={index}
            >

              <div className="category-icon">
                {category.icon}
              </div>

              <div>

                <h3>
                  {category.title}
                </h3>

                <p>
                  {category.jobs}
                </p>

              </div>

              <FaArrowRight className="category-arrow" />

            </Link>

          ))}

        </div>

      </section>

      {/* ================= FEATURED JOBS ================= */}

      <section className="home-section featured-section">

        <div className="section-heading">

          <div>

            <span className="section-label">
              FEATURED OPPORTUNITIES
            </span>

            <h2>
              Latest Job Openings
            </h2>

            <p>
              Explore some of the latest opportunities from
              leading companies.
            </p>

          </div>

          <Link to="/jobs">
            Browse All
            <FaArrowRight />
          </Link>

        </div>

        <div className="featured-jobs-grid">

          {featuredJobs.map((job, index) => (

            <div
              className="featured-job-card"
              key={index}
            >

              <div className="featured-job-top">

                <div className="featured-company-logo">
                  <FaBuilding />
                </div>

                <span className="new-job-badge">
                  Featured
                </span>

              </div>

              <h3>
                {job.title}
              </h3>

              <p className="featured-company">
                {job.company}
              </p>

              <div className="featured-meta">

                <span>
                  <FaMapMarkerAlt />
                  {job.location}
                </span>

                <span>
                  <FaBriefcase />
                  {job.type}
                </span>

              </div>

              <div className="featured-bottom">

                <strong>
                  {job.salary}
                </strong>

                <Link to="/jobs">
                  View Job
                  <FaArrowRight />
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= COMPANIES ================= */}

      <section className="companies-section">

        <div className="companies-content">

          <span className="section-label">
            TRUSTED BY COMPANIES
          </span>

          <h2>
            Your next opportunity could be here
          </h2>

          <p>
            Thousands of companies use our platform to
            find talented professionals.
          </p>

          <div className="companies-list">

            {companies.map((company, index) => (

              <div
                className="company-item"
                key={index}
              >
                <FaBuilding />
                {company}
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= EMPLOYER CTA ================= */}

      <section className="employer-cta">

        <div className="employer-cta-content">

          <div>

            <span className="section-label">
              FOR EMPLOYERS
            </span>

            <h2>
              Find the right talent for your team
            </h2>

            <p>
              Post your job and connect with skilled
              candidates looking for their next opportunity.
            </p>

          </div>

          <Link
            to="/employer"
            className="cta-button"
          >
            Post a Job
            <FaArrowRight />
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;