import React from 'react';
import { useDispatch } from 'react-redux';
import { Job } from '../types/Job';
import { clearSelectedJob } from '../redux/jobSlice';

interface JobDetailsModalProps {
  job: Job;
  onApply: (jobId: number) => void;
}

const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ job, onApply }) => {
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch(clearSelectedJob());
  };

  const handleApply = () => {
    onApply(job.id);
    handleClose();
  };

  return (
    <>
      <div className="modal-backdrop fade show"></div>
      <div className="modal fade show d-block" tabIndex={-1} role="dialog">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content job-details-modal">
            <div className="modal-header">
              <h4 className="modal-title">{job.title}</h4>
              <button 
                type="button" 
                className="btn-close" 
                onClick={handleClose}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="company-header">
                <div className="company-logo">
                  <i className="bi bi-building"></i>
                </div>
                <div className="company-details">
                  <h5 className="company-name">{job.company}</h5>
                  <div className="job-meta">
                    <div className="meta-item">
                      <i className="bi bi-briefcase me-2"></i>
                      <span>Experience: {job.experience}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="section">
                <h5 className="section-title">
                  <i className="bi bi-tags me-2"></i>
                  Skills Required
                </h5>
                <div className="skills-container modal-skills">
                  {Array.isArray(job.skills) ? 
                    job.skills.map((skill, index) => (
                      <span key={index} className="skill-badge">{skill}</span>
                    )) : 
                    <span className="skill-badge">{job.skills}</span>
                  }
                </div>
              </div>
              
              <div className="section">
                <h5 className="section-title">
                  <i className="bi bi-file-text me-2"></i>
                  Job Description
                </h5>
                <div className="job-description-container modal-description">
                  <div className="job-description-full">
                    {job.description}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={handleClose}
              >
                <i className="bi bi-x-circle me-1"></i>
                Close
              </button>
              {!job.applied && (
                <button 
                  type="button" 
                  className="btn btn-primary" 
                  onClick={handleApply}
                >
                  <i className="bi bi-send me-1"></i>
                  Apply Now
                </button>
              )}
              {job.applied && (
                <span className="applied-status">
                  <i className="bi bi-check-circle me-1"></i>
                  You have already applied
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobDetailsModal;