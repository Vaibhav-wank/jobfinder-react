import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaPlus,
  FaUsers,
  FaTrash,
} from "react-icons/fa";

function EmployerDashboard() {
  const [showForm, setShowForm] = useState(false);

  const [jobs, setJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("employerJobs")) || [];
  });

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

    const newJob = {
      id: Date.now(),
      ...formData,
      posted: "Just now",
    };

    const updatedJobs = [...jobs, newJob];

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
            <h1>Employer Dashboard</h1>

            <p>
              Manage your job postings and find talented candidates.
            </p>
          </div>

          <button
            className="post-job-btn"
            onClick={() => setShowForm(!showForm)}
          >
            <FaPlus />
            Post a Job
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

        </div>

        {/* Post Job Form */}

        {showForm && (

          <div className="post-job-card">

            <h2>Post a New Job</h2>

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="employer-form-group">

                  <label>Job Title</label>

                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Frontend Developer"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="employer-form-group">

                  <label>Company Name</label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Company name"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              <div className="form-row">

                <div className="employer-form-group">

                  <label>Location</label>

                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. Pune, Maharashtra"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="employer-form-group">

                  <label>Salary</label>

                  <input
                    type="text"
                    name="salary"
                    placeholder="e.g. ₹5 - ₹8 LPA"
                    value={formData.salary}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              <div className="form-row">

                <div className="employer-form-group">

                  <label>Job Type</label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Internship</option>
                    <option>Remote</option>
                  </select>

                </div>

                <div className="employer-form-group">

                  <label>Category</label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option>IT & Software</option>
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>Human Resources</option>
                    <option>Finance</option>
                    <option>Sales</option>
                  </select>

                </div>

              </div>

              <div className="employer-form-group">

                <label>Job Description</label>

                <textarea
                  name="description"
                  placeholder="Describe the job..."
                  rows="6"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-actions">

                <button
                  type="button"
                  className="cancel-job-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-job-btn"
                >
                  Post Job
                </button>

              </div>

            </form>

          </div>

        )}

        {/* Posted Jobs */}

        <div className="employer-jobs">

          <div className="section-title">

            <div>
              <h2>Your Job Postings</h2>
              <p>Manage your posted jobs.</p>
            </div>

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

                    <h3>{job.title}</h3>

                    <p>{job.company}</p>

                    <span>{job.location}</span>

                  </div>

                  <div className="employer-job-actions">

                    <Link to="/jobs">
                      View
                    </Link>

                    <button
                      onClick={() => deleteJob(job.id)}
                      title="Delete Job"
                    >
                      <FaTrash />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="no-employer-jobs">

              <FaBriefcase />

              <h3>No Jobs Posted Yet</h3>

              <p>
                Click "Post a Job" to create your first job listing.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default EmployerDashboard;