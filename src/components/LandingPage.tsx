import React from 'react';

interface LandingPageProps {
  onExploreJobs: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onExploreJobs }) => {
  return (
    <div className="landing-page">
      <div className="landing-container">
        <div className="landing-content">
          <div className="landing-header">
            <i className="bi bi-briefcase landing-icon"></i>
            <h1 className="landing-title">Welcome to Job Portal</h1>
            <p className="landing-subtitle">
              Discover amazing career opportunities and find your dream job today!
            </p>
          </div>
          
          <div className="landing-features">
            <div className="feature-item">
              <i className="bi bi-search"></i>
              <span>Search thousands of jobs</span>
            </div>
            <div className="feature-item">
              <i className="bi bi-building"></i>
              <span>Top companies hiring</span>
            </div>
            <div className="feature-item">
              <i className="bi bi-graph-up"></i>
              <span>Advance your career</span>
            </div>
          </div>
          
          <button 
            className="btn btn-primary btn-lg explore-btn"
            onClick={onExploreJobs}
          >
            <i className="bi bi-compass me-2"></i>
            Explore Opportunities
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;