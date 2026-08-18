import { useState } from "react";
import {
  FaBriefcase,
  FaPlus,
  FaTrash,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaUsers,
  FaBuilding,
} from "react-icons/fa";

function Employer() {
  const [jobs, setJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("employerJobs")) || [];
  });

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full Time",
    salary: "",
    category: "IT & Software",
    description: "",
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
      !formData.title ||
      !formData.company ||
      !formData.location ||
      !formData.salary ||
      !formData.description
    ) {
      alert("Please fill all fields.");
      return;
    }

    const newJob = {
      id: Date.now(),
      ...formData,
      posted: "Just now",
    };

    const updatedJobs = [newJob, ...jobs];

    setJobs(updatedJobs);

    localStorage.setItem(
      "employerJobs",
      JSON.stringify(updatedJobs)
    );

    setFormData({
      title: "",
      company: "",
      location: "",
      type: "Full Time",
      salary: "",
      category: "IT & Software",
      description: "",
    });

    setShowForm(false);
  };

  const deleteJob = (id) => {
    const updatedJobs = jobs.filter(
      (job) => job.id !== id
    );

    setJobs(updatedJobs);

    localStorage.setItem(
      "employerJobs",
      JSON.stringify(updatedJobs)
    );
  };

  return (
    <div className="employer-page">

      <div className="employer-container">

        {/* Header */}

        <div className="employer-header">

          <div>
            <span className="section-label">
              EMPLOYER PORTAL
            </span>

            <h1>Employer Dashboard</h1>

            <p>
              Manage your job postings and find the
              right candidates for your company.
            </p>
          </div>

          <button
            className="post-job-btn"
            onClick={() =>
              setShowForm(!showForm)
            }
          >
            <FaPlus />

            {showForm
              ? "Close Form"
              : "Post a Job"}
          </button>

        </div>

        {/* Statistics */}

        <div className="employer-stats">

          <div className="employer-stat-card">

            <div className="stat-icon">
              <FaBriefcase />
            </div>

            <div>
              <span>Total Jobs</span>
              <strong>{jobs.length}</strong>
            </div>

          </div>

          <div className="employer-stat-card">

            <div className="stat-icon">
              <FaUsers />
            </div>

            <div>
              <span>Total Applications</span>
              <strong>0</strong>
            </div>

          </div>

          <div className="employer-stat-card">

            <div className="stat-icon">
              <FaBuilding />
            </div>

            <div>
              <span>Active Jobs</span>
              <strong>{jobs.length}</strong>
            </div>

          </div>

        </div>

        {/* Post Job Form */}

        {showForm && (

          <div className="post-job-card">

            <div className="post-job-heading">

              <div>
                <h2>Post a New Job</h2>

                <p>
                  Add details about the position you
                  want to advertise.
                </p>
              </div>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-grid">

                {/* Job Title */}

                <div className="form-group">

                  <label>
                    Job Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Frontend Developer"
                    value={formData.title}
                    onChange={handleChange}
                  />

                </div>

                {/* Company */}

                <div className="form-group">

                  <label>
                    Company Name
                  </label>

                  <input
                    type="text"
                    name="company"
                    placeholder="e.g. Tech Solutions"
                    value={formData.company}
                    onChange={handleChange}
                  />

                </div>

                {/* Location */}

                <div className="form-group">

                  <label>
                    Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. Nagpur, Maharashtra"
                    value={formData.location}
                    onChange={handleChange}
                  />

                </div>

                {/* Salary */}

                <div className="form-group">

                  <label>
                    Salary
                  </label>

                  <input
                    type="text"
                    name="salary"
                    placeholder="e.g. ₹4 - ₹7 LPA"
                    value={formData.salary}
                    onChange={handleChange}
                  />

                </div>

                {/* Job Type */}

                <div className="form-group">

                  <label>
                    Job Type
                  </label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option>
                      Full Time
                    </option>

                    <option>
                      Part Time
                    </option>

                    <option>
                      Internship
                    </option>

                    <option>
                      Remote
                    </option>
                  </select>

                </div>

                {/* Category */}

                <div className="form-group">

                  <label>
                    Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option>
                      IT & Software
                    </option>

                    <option>
                      Design
                    </option>

                    <option>
                      Marketing
                    </option>

                    <option>
                      Human Resources
                    </option>

                    <option>
                      Finance
                    </option>

                    <option>
                      Sales
                    </option>
                  </select>

                </div>

              </div>

              {/* Description */}

              <div className="form-group full-width">

                <label>
                  Job Description
                </label>

                <textarea
                  name="description"
                  rows="5"
                  placeholder="Write a description for this job..."
                  value={formData.description}
                  onChange={handleChange}
                />

              </div>

              <button
                type="submit"
                className="submit-job-btn"
              >
                <FaPlus />
                Publish Job
              </button>

            </form>

          </div>

        )}

        {/* Posted Jobs */}

        <div className="posted-jobs-section">

          <div className="posted-jobs-header">

            <div>
              <h2>My Job Postings</h2>

              <p>
                Manage the jobs you have posted.
              </p>
            </div>

            <span>
              {jobs.length} Jobs
            </span>

          </div>

          {jobs.length > 0 ? (

            <div className="employer-job-list">

              {jobs.map((job) => (

                <div
                  className="employer-job-card"
                  key={job.id}
                >

                  <div className="employer-job-icon">
                    <FaBriefcase />
                  </div>

                  <div className="employer-job-info">

                    <h3>
                      {job.title}
                    </h3>

                    <p className="employer-company">
                      {job.company}
                    </p>

                    <div className="employer-job-meta">

                      <span>
                        <FaMapMarkerAlt />
                        {job.location}
                      </span>

                      <span>
                        <FaBriefcase />
                        {job.type}
                      </span>

                      <span>
                        <FaMoneyBillWave />
                        {job.salary}
                      </span>

                    </div>

                    <span className="employer-category">
                      {job.category}
                    </span>

                  </div>

                  <div className="employer-job-actions">

                    <span>
                      {job.posted}
                    </span>

                    <button
                      className="delete-job-btn"
                      onClick={() =>
                        deleteJob(job.id)
                      }
                    >
                      <FaTrash />
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="no-posted-jobs">

              <div>
                <FaBriefcase />
              </div>

              <h3>
                No Jobs Posted Yet
              </h3>

              <p>
                Start by posting your first job
                opportunity.
              </p>

              <button
                onClick={() =>
                  setShowForm(true)
                }
              >
                <FaPlus />
                Post Your First Job
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Employer;