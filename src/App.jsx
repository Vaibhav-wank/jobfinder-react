import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import ApplyJob from "./pages/ApplyJob";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Applications from "./pages/Applications";
import EmployerDashboard from "./pages/EmployerDashboard";
import Footer from "./components/Footer";
import Employer from "./pages/Employer";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route
          path="/jobs/:id"
          element={<JobDetails />}
        />
        <Route
  path="/apply/:id"
  element={<ApplyJob />}
/>
<Route
  path="/login"
  element={<Login />}
/>
<Route
  path="/register"
  element={<Register />}
/>
<Route
  path="/profile"
  element={<Profile />}
/>
<Route
  path="/applications"
  element={<Applications />}
/>
<Route
  path="/employer"
  element={<EmployerDashboard />}
/>
<Route
  path="/employer"
  element={<Employer />}
/>
<Route
  path="*"
  element={<NotFound />}
/>
      </Routes>
<Footer />
    </BrowserRouter>
  );
}

export default App;