import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/Landingpage.css";

const LandingPage = () => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/profile"); // Redirect to separate profile page
  };

  return (
    <div className="landing-page">
      <div className="header">
        <h1>Welcome to Quiz Portal</h1>
        <div className="profile-icon" onClick={handleProfileClick}>👤</div>
      </div>

      <Link to="/generate-quiz">
        <button>Generate Quiz</button>
      </Link>
    </div>
  );
};

export default LandingPage;
