import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaFileUpload,
} from "react-icons/fa";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova Solutions",
  },
  {
    id: 2,
    title: "React JS Developer",
    company: "DigitalSphere",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Minds",
  },
  {
    id: 4,
    title: "Digital Marketing Executive",
    company: "MarketPro India",
  },
  {
    id: 5,
    title: "Python Developer",
    company: "CodeCraft Technologies",
  },
  {
    id: 6,
    title: "HR Executive",
    company: "PeopleFirst Ltd.",
  },
];

function ApplyJob() {
  const { id } = useParams();

  const job = jobs.find(
    (item) => item.id === Number(id)
  );

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  const existingApplications =
    JSON.parse(localStorage.getItem("applications")) || [];

  const newApplication = {
    id: Date.now(),
    jobId: job.id,
    jobTitle: job.title,
    company: job.company,
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    coverLetter: formData.coverLetter,
    resume: formData.resume?.name || "Resume uploaded",
    status: "Under Review",
    appliedDate: new Date().toLocaleDateString(),
  };

  localStorage.setItem(
    "applications",
    JSON.stringify([
      ...existingApplications,
      newApplication,
    ])
  );

  setSubmitted(true);
};

  if (!job) {
    return (
      <div className="job-not-found">
        <h2>Job Not Found</h2>

        <p>
          The job you are trying to apply for does not exist.
        </p>

        <Link to="/jobs">
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="application-success">

        <div className="success-card">

          <div className="success-icon">
            ✓
          </div>

          <h1>Application Submitted!</h1>

          <p>
            Your application for
            <strong> {job.title} </strong>
            at
            <strong> {job.company} </strong>
            has been submitted successfully.
          </p>

          <p className="success-message">
            The company will review your application
            and contact you if you are shortlisted.
          </p>

          <Link
            to="/jobs"
            className="back-jobs-btn"
          >
            Browse More Jobs
          </Link>

        </div>

      </div>
    );
  }

  return (
    <div className="apply-page">

      <div className="apply-container">

        <Link
          to={`/jobs/${job.id}`}
          className="back-link"
        >
          <FaArrowLeft />
          Back to Job Details
        </Link>

        {/* Page Header */}

        <div className="apply-header">

          <h1>Apply for this Job</h1>

          <p>
            Complete the form below to submit your application.
          </p>

        </div>

        {/* Job Information */}

        <div className="apply-job-info">

          <div className="apply-job-icon">
            💼
          </div>

          <div>
            <h2>{job.title}</h2>
            <p>{job.company}</p>
          </div>

        </div>

        {/* Application Form */}

        <form
          className="application-form"
          onSubmit={handleSubmit}
        >

          <h2>Personal Information</h2>

          {/* Name */}

          <div className="form-group">

            <label>
              Full Name
            </label>

            <div className="input-wrapper">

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

          <div className="form-group">

            <label>
              Email Address
            </label>

            <div className="input-wrapper">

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

          <div className="form-group">

            <label>
              Phone Number
            </label>

            <div className="input-wrapper">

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

          {/* Resume */}

          <div className="form-group">

            <label>
              Upload Resume
            </label>

            <div className="file-input">

              <FaFileUpload />

              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                required
              />

            </div>

            <small>
              Accepted formats: PDF, DOC, DOCX
            </small>

          </div>

          {/* Cover Letter */}

          <div className="form-group">

            <label>
              Cover Letter
            </label>

            <textarea
              name="coverLetter"
              placeholder="Write a short cover letter..."
              value={formData.coverLetter}
              onChange={handleChange}
              rows="7"
              required
            />

          </div>

          {/* Submit */}

          <button
            type="submit"
            className="submit-application"
          >
            Submit Application
          </button>

        </form>

      </div>

    </div>
  );
}

export default ApplyJob;