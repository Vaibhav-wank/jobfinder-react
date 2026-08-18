import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
  FaArrowRight,
  FaTrash,
} from "react-icons/fa";
import { useState } from "react";

function Applications() {
  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem("applications");

    return savedApplications
      ? JSON.parse(savedApplications)
      : [];
  });

  const clearApplications = () => {
    localStorage.removeItem("applications");
    setApplications([]);
  };

  return (
    <div className="applications-page">

      <div className="applications-container">

        {/* Header */}

        <div className="applications-header">

          <div>
            <span className="section-label">
              JOB SEEKER
            </span>

            <h1>My Applications</h1>

            <p>
              Track all the jobs you have applied for.
            </p>
          </div>

          {applications.length > 0 && (
            <button
              className="clear-applications"
              onClick={clearApplications}
            >
              <FaTrash />
              Clear All
            </button>
          )}

        </div>

        {/* Applications */}

        {applications.length > 0 ? (

          <div className="applications-list">

            {applications.map((application) => (

              <div
                className="application-card"
                key={application.id}
              >

                <div className="application-icon">
                  <FaBriefcase />
                </div>

                <div className="application-info">

                  <h2>
                    {application.title}
                  </h2>

                  <p className="application-company">
                    {application.company}
                  </p>

                  <div className="application-meta">

                    <span>
                      <FaMapMarkerAlt />
                      {application.location}
                    </span>

                    <span>
                      <FaCalendarAlt />
                      Applied on {application.appliedDate}
                    </span>

                  </div>

                </div>

                <div className="application-status">

                  <span className="status-badge">
                    <FaCheckCircle />
                    Applied
                  </span>

                  <Link
                    to={`/jobs/${application.jobId}`}
                    className="view-application-job"
                  >
                    View Job
                    <FaArrowRight />
                  </Link>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="no-applications">

            <div className="no-applications-icon">
              <FaBriefcase />
            </div>

            <h2>
              No Applications Yet
            </h2>

            <p>
              You haven't applied for any jobs yet.
              Start exploring opportunities and apply
              for your dream job.
            </p>

            <Link
              to="/jobs"
              className="browse-jobs-btn"
            >
              Browse Jobs
              <FaArrowRight />
            </Link>

          </div>

        )}

      </div>

    </div>
  );
}

export default Applications;