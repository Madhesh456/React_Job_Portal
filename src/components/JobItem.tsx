import React from 'react';
import { useDispatch } from 'react-redux';
import { Job } from '../types/Job';
import { selectJob } from '../redux/jobSlice';

interface JobItemProps {
  job: Job;
  onApply: (jobId: number) => void;
}

const JobItem: React.FC<JobItemProps> = ({ job, onApply }) => {
  const dispatch = useDispatch();

  const handleTitleClick = () => {
    dispatch(selectJob(job));
  };

  const handleApplyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onApply(job.id);
  };

  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3 className="job-title" onClick={handleTitleClick}>
          {job.title}
        </h3>
        {job.applied ? (
          <span className="badge bg-success applied-badge">
            <i className="bi bi-check-circle me-1"></i>
            Applied
          </span>
        ) : (
          <button 
            className="btn btn-primary apply-btn" 
            onClick={handleApplyClick}
          >
            <i className="bi bi-send me-1"></i>
            Apply
          </button>
        )}
      </div>
      
      <div className="company-info">
        <i className="bi bi-building me-2"></i>
        <span>{job.company}</span>
      </div>
      
      <div className="job-meta">
        <div className="meta-item">
          <i className="bi bi-briefcase me-2"></i>
          <span>{job.experience} {job.experience === 1 ? 'year' : 'years'} experience</span>
        </div>
        <div className="meta-item">
          <i className="bi bi-tags me-2"></i>
          <div className="skills-container">
            {Array.isArray(job.skills) ? 
              job.skills.map((skill, index) => (
                <span key={index} className="skill-badge">{skill}</span>
              )) : 
              <span className="skill-badge">{job.skills}</span>
            }
          </div>
        </div>
      </div>
      
      <div className="job-description-container">
        <h4 className="description-title">Description</h4>
        <div className="job-description">
          {job.description.substring(0, 150)}{job.description.length > 150 ? '...' : ''}
        </div>
      </div>
      
      <div className="job-card-footer">
        <button 
          className="btn btn-link view-details" 
          onClick={handleTitleClick}
        >
          View Details
          <i className="bi bi-arrow-right ms-1"></i>
        </button>
      </div>
    </div>
  );
};

export default JobItem;