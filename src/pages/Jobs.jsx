import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaBriefcase,
  FaFilter,
  FaTimes,
} from "react-icons/fa";

const defaultJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Pune, Maharashtra",
    type: "Full Time",
    salary: "₹5 - ₹8 LPA",
    category: "IT & Software",
    posted: "2 days ago",
    description:
      "We are looking for a skilled Frontend Developer with experience in React.js.",
  },
  {
    id: 2,
    title: "React JS Developer",
    company: "DigitalSphere",
    location: "Mumbai, Maharashtra",
    type: "Full Time",
    salary: "₹6 - ₹10 LPA",
    category: "IT & Software",
    posted: "1 day ago",
    description:
      "Join our development team and build modern web applications using React.",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Minds",
    location: "Bangalore, Karnataka",
    type: "Full Time",
    salary: "₹4 - ₹7 LPA",
    category: "Design",
    posted: "3 days ago",
    description:
      "Create beautiful and user-friendly digital experiences for our customers.",
  },
  {
    id: 4,
    title: "Digital Marketing Executive",
    company: "MarketPro India",
    location: "Delhi, India",
    type: "Full Time",
    salary: "₹3 - ₹5 LPA",
    category: "Marketing",
    posted: "5 days ago",
    description:
      "Manage digital marketing campaigns and improve our online presence.",
  },
  {
    id: 5,
    title: "Python Developer",
    company: "CodeCraft Technologies",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    salary: "₹5 - ₹9 LPA",
    category: "IT & Software",
    posted: "1 week ago",
    description:
      "Develop backend applications and APIs using Python.",
  },
  {
    id: 6,
    title: "HR Executive",
    company: "PeopleFirst Ltd.",
    location: "Nagpur, Maharashtra",
    type: "Full Time",
    salary: "₹3 - ₹6 LPA",
    category: "Human Resources",
    posted: "4 days ago",
    description:
      "Handle recruitment, employee relations and HR operations.",
  },
];

function Jobs() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [jobs, setJobs] = useState(defaultJobs);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const employerJobs =
      JSON.parse(localStorage.getItem("employerJobs")) || [];

    setJobs([...defaultJobs, ...employerJobs]);
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase().trim();
    const locationText = location.toLowerCase().trim();

    const matchesSearch =
      job.title.toLowerCase().includes(searchText) ||
      job.company.toLowerCase().includes(searchText) ||
      job.category.toLowerCase().includes(searchText);

    const matchesLocation =
      job.location.toLowerCase().includes(locationText);

    const matchesType =
      jobType === "" || job.type === jobType;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesType
    );
  });

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("");
  };

  return (
    <div className="jobs-page">

      {/* ================= HEADER ================= */}

      <section className="jobs-header">

        <div className="jobs-header-content">

          <span className="section-label">
            EXPLORE OPPORTUNITIES
          </span>

          <h1>
            Find Your Next Job
          </h1>

          <p>
            Search through available opportunities and
            find the perfect role for your career.
          </p>

          {/* Search */}

          <div className="jobs-search">

            <div className="jobs-search-input">

              <FaSearch />

              <input
                type="text"
                placeholder="Job title, company or keyword"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

            <div className="jobs-search-input">

              <FaMapMarkerAlt />

              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
              />

            </div>

            <button
              type="button"
              onClick={() => {
                setSearch(search.trim());
                setLocation(location.trim());
              }}
            >
              <FaSearch />
              Search
            </button>

          </div>

        </div>

      </section>

      {/* ================= JOBS ================= */}

      <section className="jobs-container">

        {/* Top */}

        <div className="jobs-top">

          <div>

            <span className="section-label">
              JOB OPPORTUNITIES
            </span>

            <h2>
              Available Jobs
            </h2>

            <p>
              {filteredJobs.length}{" "}
              {filteredJobs.length === 1
                ? "job"
                : "jobs"}{" "}
              found
            </p>

          </div>

          <div className="jobs-top-actions">

            <button
              className="filter-btn"
              onClick={() =>
                setShowFilters(!showFilters)
              }
            >
              {showFilters ? (
                <FaTimes />
              ) : (
                <FaFilter />
              )}

              {showFilters
                ? "Close Filters"
                : "Filters"}
            </button>

            {(search ||
              location ||
              jobType) && (
              <button
                className="clear-filter-btn"
                onClick={clearFilters}
              >
                Clear All
              </button>
            )}

          </div>

        </div>

        <div className="jobs-content">

          {/* ================= SIDEBAR ================= */}

          <aside
            className={`jobs-sidebar ${
              showFilters
                ? "filters-visible"
                : ""
            }`}
          >

            <div className="sidebar-header">

              <h3>
                Filter Jobs
              </h3>

              <button
                onClick={() =>
                  setShowFilters(false)
                }
              >
                <FaTimes />
              </button>

            </div>

            {/* Job Type */}

            <div className="filter-group">

              <h4>
                Job Type
              </h4>

              <label>

                <input
                  type="radio"
                  name="jobType"
                  checked={jobType === ""}
                  onChange={() =>
                    setJobType("")
                  }
                />

                <span>All Jobs</span>

              </label>

              <label>

                <input
                  type="radio"
                  name="jobType"
                  checked={
                    jobType === "Full Time"
                  }
                  onChange={() =>
                    setJobType("Full Time")
                  }
                />

                <span>Full Time</span>

              </label>

              <label>

                <input
                  type="radio"
                  name="jobType"
                  checked={
                    jobType === "Part Time"
                  }
                  onChange={() =>
                    setJobType("Part Time")
                  }
                />

                <span>Part Time</span>

              </label>

              <label>

                <input
                  type="radio"
                  name="jobType"
                  checked={
                    jobType === "Internship"
                  }
                  onChange={() =>
                    setJobType("Internship")
                  }
                />

                <span>Internship</span>

              </label>

              <label>

                <input
                  type="radio"
                  name="jobType"
                  checked={
                    jobType === "Remote"
                  }
                  onChange={() =>
                    setJobType("Remote")
                  }
                />

                <span>Remote</span>

              </label>

            </div>

            {/* Category */}

            <div className="filter-group">

              <h4>
                Popular Categories
              </h4>

              <button
                className={
                  search === "IT & Software"
                    ? "category-filter active"
                    : "category-filter"
                }
                onClick={() =>
                  setSearch("IT & Software")
                }
              >
                IT & Software
              </button>

              <button
                className="category-filter"
                onClick={() =>
                  setSearch("Design")
                }
              >
                Design
              </button>

              <button
                className="category-filter"
                onClick={() =>
                  setSearch("Marketing")
                }
              >
                Marketing
              </button>

              <button
                className="category-filter"
                onClick={() =>
                  setSearch("Human Resources")
                }
              >
                Human Resources
              </button>

            </div>

            {/* Location */}

            <div className="filter-group">

              <h4>
                Quick Locations
              </h4>

              <button
                className="category-filter"
                onClick={() =>
                  setLocation("Pune")
                }
              >
                Pune
              </button>

              <button
                className="category-filter"
                onClick={() =>
                  setLocation("Mumbai")
                }
              >
                Mumbai
              </button>

              <button
                className="category-filter"
                onClick={() =>
                  setLocation("Nagpur")
                }
              >
                Nagpur
              </button>

              <button
                className="category-filter"
                onClick={() =>
                  setLocation("Bangalore")
                }
              >
                Bangalore
              </button>

            </div>

          </aside>

          {/* ================= JOB LIST ================= */}

          <div className="job-list">

            {filteredJobs.length > 0 ? (

              filteredJobs.map((job) => (

                <div
                  className="job-card"
                  key={job.id}
                >

                  {/* Company Logo */}

                  <div className="company-logo">
                    <FaBriefcase />
                  </div>

                  {/* Job Information */}

                  <div className="job-info">

                    <h3>
                      {job.title}
                    </h3>

                    <p className="company-name">
                      {job.company}
                    </p>

                    <div className="job-meta">

                      <span>
                        <FaMapMarkerAlt />
                        {job.location}
                      </span>

                      <span>
                        <FaBriefcase />
                        {job.type}
                      </span>

                    </div>

                    <div className="job-bottom">

                      <span className="salary">
                        {job.salary}
                      </span>

                      <span className="category">
                        {job.category}
                      </span>

                    </div>

                  </div>

                  {/* Action */}

                  <div className="job-action">

                    <span>
                      {job.posted}
                    </span>

                    <Link
                      to={`/jobs/${job.id}`}
                      className="view-job-btn"
                    >
                      View Job
                    </Link>

                  </div>

                </div>

              ))

            ) : (

              <div className="no-jobs">

                <div className="no-jobs-icon">
                  <FaSearch />
                </div>

                <h3>
                  No Jobs Found
                </h3>

                <p>
                  We couldn't find any jobs matching
                  your search.
                </p>

                <button
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>

              </div>

            )}

          </div>

        </div>

      </section>

    </div>
  );
}

export default Jobs;