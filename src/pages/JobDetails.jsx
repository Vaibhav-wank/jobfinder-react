import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaMoneyBillWave,
  FaClock,
  FaArrowLeft,
  FaCheckCircle,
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
    experience: "1 - 3 Years",
    posted: "2 days ago",
    description:
      "We are looking for a talented Frontend Developer to join our growing team. You will work on modern web applications and create responsive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React JS", "Git"],
  },
  {
    id: 2,
    title: "React JS Developer",
    company: "DigitalSphere",
    location: "Mumbai, Maharashtra",
    type: "Full Time",
    salary: "₹6 - ₹10 LPA",
    category: "IT & Software",
    experience: "1 - 3 Years",
    posted: "1 day ago",
    description:
      "DigitalSphere is looking for a React JS Developer to build high-quality and scalable web applications using modern frontend technologies.",
    skills: [
      "React JS",
      "JavaScript",
      "HTML",
      "CSS",
      "REST API",
    ],
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Minds",
    location: "Bangalore, Karnataka",
    type: "Full Time",
    salary: "₹4 - ₹7 LPA",
    category: "Design",
    experience: "1 - 3 Years",
    posted: "3 days ago",
    description:
      "Join our creative team as a UI/UX Designer and help us create beautiful, simple and user-friendly digital experiences.",
    skills: [
      "Figma",
      "UI Design",
      "UX Research",
      "Wireframing",
      "Prototyping",
    ],
  },
  {
    id: 4,
    title: "Digital Marketing Executive",
    company: "MarketPro India",
    location: "Delhi, India",
    type: "Full Time",
    salary: "₹3 - ₹5 LPA",
    category: "Marketing",
    experience: "Fresher",
    posted: "5 days ago",
    description:
      "MarketPro India is looking for a Digital Marketing Executive to help manage campaigns, social media and online marketing activities.",
    skills: [
      "SEO",
      "Social Media",
      "Google Ads",
      "Content Marketing",
      "Analytics",
    ],
  },
  {
    id: 5,
    title: "Python Developer",
    company: "CodeCraft Technologies",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    salary: "₹5 - ₹9 LPA",
    category: "IT & Software",
    experience: "1 - 3 Years",
    posted: "1 week ago",
    description:
      "CodeCraft Technologies is hiring a Python Developer to develop backend applications, APIs and scalable software solutions.",
    skills: ["Python", "Django", "REST API", "SQL", "Git"],
  },
  {
    id: 6,
    title: "HR Executive",
    company: "PeopleFirst Ltd.",
    location: "Nagpur, Maharashtra",
    type: "Full Time",
    salary: "₹3 - ₹6 LPA",
    category: "Human Resources",
    experience: "Fresher",
    posted: "4 days ago",
    description:
      "PeopleFirst Ltd. is looking for an HR Executive to support recruitment, employee management and HR operations.",
    skills: [
      "Recruitment",
      "Communication",
      "HR Management",
      "MS Office",
      "Employee Relations",
    ],
  },
];

function JobDetails() {
  const { id } = useParams();

  const employerJobs =
    JSON.parse(localStorage.getItem("employerJobs")) || [];

  const allJobs = [...defaultJobs, ...employerJobs];

  const job = allJobs.find(
    (item) => item.id === Number(id)
  );

  const [applied, setApplied] = useState(() => {
    const saved =
      localStorage.getItem("applications");

    if (!saved || !job) {
      return false;
    }

    const applications = JSON.parse(saved);

    return applications.some(
      (application) =>
        application.jobId === job.id
    );
  });

  if (!job) {
    return (
      <div className="job-not-found">

        <h1>Job Not Found</h1>

        <p>
          The job you are looking for does not exist.
        </p>

        <Link to="/jobs">
          <FaArrowLeft />
          Back to Jobs
        </Link>

      </div>
    );
  }

  const handleApply = () => {
    const saved =
      localStorage.getItem("applications");

    const applications = saved
      ? JSON.parse(saved)
      : [];

    const alreadyApplied = applications.some(
      (application) =>
        application.jobId === job.id
    );

    if (alreadyApplied) {
      setApplied(true);
      return;
    }

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      appliedDate:
        new Date().toLocaleDateString("en-IN"),
      status: "Applied",
    };

    const updatedApplications = [
      ...applications,
      newApplication,
    ];

    localStorage.setItem(
      "applications",
      JSON.stringify(updatedApplications)
    );

    setApplied(true);
  };

  return (
    <div className="job-details-page">

      <div className="job-details-container">

        <Link
          to="/jobs"
          className="back-to-jobs"
        >
          <FaArrowLeft />
          Back to Jobs
        </Link>

        {/* Header */}

        <div className="job-details-header">

          <div className="job-details-company-icon">
            <FaBriefcase />
          </div>

          <div className="job-details-title">

            <h1>{job.title}</h1>

            <p>{job.company}</p>

            <div className="job-details-meta">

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

          </div>

        </div>

        {/* Content */}

        <div className="job-details-grid">

          <main className="job-details-main">

            <section className="job-details-card">

              <h2>Job Description</h2>

              <p className="job-description">
                {job.description}
              </p>

            </section>

            <section className="job-details-card">

              <h2>Required Skills</h2>

              <div className="job-skills">

                {job.skills &&
                  job.skills.map(
                    (skill, index) => (
                      <span key={index}>
                        {skill}
                      </span>
                    )
                  )}

                {!job.skills && (
                  <>
                    <span>Communication</span>
                    <span>Problem Solving</span>
                    <span>Teamwork</span>
                  </>
                )}

              </div>

            </section>

            <section className="job-details-card">

              <h2>About This Position</h2>

              <div className="job-information">

                <div>
                  <FaBriefcase />

                  <span>
                    <strong>
                      Experience
                    </strong>

                    {job.experience ||
                      "Not specified"}
                  </span>
                </div>

                <div>
                  <FaClock />

                  <span>
                    <strong>
                      Job Type
                    </strong>

                    {job.type}
                  </span>
                </div>

                <div>
                  <FaMoneyBillWave />

                  <span>
                    <strong>
                      Salary
                    </strong>

                    {job.salary}
                  </span>
                </div>

              </div>

            </section>

          </main>

          {/* Apply Sidebar */}

          <aside className="job-details-sidebar">

            <div className="apply-card">

              <h3>
                Interested in this job?
              </h3>

              <p>
                Apply now and take the next step
                in your career.
              </p>

              {applied ? (

                <div className="already-applied">

                  <FaCheckCircle />

                  <strong>
                    Application Submitted
                  </strong>

                  <span>
                    You have already applied for
                    this position.
                  </span>

                  <Link to="/applications">
                    View My Applications
                  </Link>

                </div>

              ) : (

                <button
                  className="apply-now-btn"
                  onClick={handleApply}
                >
                  Apply Now
                </button>

              )}

              <div className="apply-info">

                <span>
                  <FaMapMarkerAlt />
                  {job.location}
                </span>

                <span>
                  <FaBriefcase />
                  {job.category}
                </span>

                <span>
                  <FaClock />
                  Posted {job.posted}
                </span>

              </div>

            </div>

          </aside>

        </div>

      </div>

    </div>
  );
}

export default JobDetails;