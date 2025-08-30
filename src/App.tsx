import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import JobList from './components/JobList';
import LandingPage from './components/LandingPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/JobPortal.css';
import './App.css';

function App() {
  const [showJobPortal, setShowJobPortal] = useState(false);

  const handleExploreJobs = () => {
    setShowJobPortal(true);
  };

  const handleBackToHome = () => {
    setShowJobPortal(false);
  };

  return (
    <Provider store={store}>
      <div className="App">
        {showJobPortal ? (
          <>
            <nav className="navbar navbar-dark bg-primary">
              <div className="container">
                <span 
                  className="navbar-brand mb-0 h1 cursor-pointer"
                  onClick={handleBackToHome}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="bi bi-briefcase me-2"></i>
                  Job Portal
                </span>
                <div className="d-flex">
                  <button className="btn btn-outline-light btn-sm me-2" onClick={handleBackToHome}>
                    <i className="bi bi-house me-1"></i>
                    Home
                  </button>
                  <button className="btn btn-outline-light btn-sm">
                    <i className="bi bi-person-circle me-1"></i>
                    Sign In
                  </button>
                </div>
              </div>
            </nav>
            <main className="main-container">
              <JobList />
            </main>
          </>
        ) : (
          <LandingPage onExploreJobs={handleExploreJobs} />
        )}
        {/* <footer className="bg-dark text-light py-5 mt-5">
          <div className="container">
            <div className="row gy-4">
              <div className="col-md-4">
                <h5><i className="bi bi-briefcase me-2"></i>Job Portal</h5>
                <p className="text-light opacity-75">Find your dream job today with our comprehensive job listings and easy application process.</p>
              </div>
              <div className="col-md-4">
                <h5>Quick Links</h5>
                <ul className="list-unstyled">
                  <li><a href="/jobs" className="footer-link"><i className="bi bi-chevron-right me-1"></i>Browse Jobs</a></li>
                  <li><a href="/companies" className="footer-link"><i className="bi bi-chevron-right me-1"></i>Companies</a></li>
                  <li><a href="/resources" className="footer-link"><i className="bi bi-chevron-right me-1"></i>Career Resources</a></li>
                  <li><a href="/contact" className="footer-link"><i className="bi bi-chevron-right me-1"></i>Contact Us</a></li>
                </ul>
              </div>
              <div className="col-md-4 text-md-end">
                <h5>Connect With Us</h5>
                <div className="social-icons mb-3">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-light me-3"><i className="bi bi-facebook fs-5"></i></a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-light me-3"><i className="bi bi-twitter fs-5"></i></a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-light me-3"><i className="bi bi-linkedin fs-5"></i></a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-light"><i className="bi bi-instagram fs-5"></i></a>
                </div>
                <p className="mb-0 text-light opacity-75">© {new Date().getFullYear()} Job Portal. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer> */}
      </div>
    </Provider>
  );
}

export default App;
