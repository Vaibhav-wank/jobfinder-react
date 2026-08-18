# JobFinder - Job Portal Website

JobFinder is a modern job portal web application developed using React.js.

The platform allows job seekers to search and apply for jobs, while employers can post and manage job opportunities.

## 🚀 Features

### 👨‍💼 For Job Seekers

- User registration and login
- Search jobs by title, company, or keyword
- Search jobs by location
- Filter jobs by job type
- View complete job details
- Apply for jobs
- View submitted applications
- User profile
- Save jobs

### 🏢 For Employers

- Employer registration
- Employer login
- Employer dashboard
- Post new job opportunities
- View posted jobs
- Manage job listings

### 🌐 General Features

- Responsive user interface
- React Router navigation
- Dynamic job details
- Application tracking
- LocalStorage-based data persistence
- Custom 404 page
- Mobile navigation menu
- Modern black and royal blue UI

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- React Icons
- Vite
- Browser LocalStorage

## 📂 Project Structure

```text
JobFinder/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Jobs.jsx
│   │   ├── JobDetails.jsx
│   │   ├── Applications.jsx
│   │   ├── Employer.jsx
│   │   ├── PostJob.jsx
│   │   ├── Profile.jsx
│   │   ├── SavedJobs.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── package.json
├── vite.config.js
└── README.md