import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { setSearchTerm } from '../redux/jobSlice';
import JobItem from './JobItem';
import JobDetailsModal from './JobDetailsModal';
import ApplyJobModal from './ApplyJobModal';

const JobList: React.FC = () => {
  const dispatch = useDispatch();
  const { jobs, selectedJob, searchTerm } = useSelector((state: RootState) => state.jobs);
  const [applyingJob, setApplyingJob] = useState<number | null>(null);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleApply = (jobId: number) => {
    setApplyingJob(jobId);
  };

  const closeApplyModal = () => {
    setApplyingJob(null);
  };

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const jobToApply = jobs.find(job => job.id === applyingJob) || null;

  return (
    <>
      <h1 className="page-title">Find Your Dream Job</h1>
      
      <div className="search-container">
        <div className="row">
          <div className="col-md-8 col-lg-6 mx-auto">
            <div className="input-group">
              <span className="input-group-text search-icon">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control search-input"
                placeholder="Search jobs by title..."
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          </div>
        </div>
      </div>
      
      {filteredJobs.length === 0 ? (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          No jobs found matching your search criteria.
        </div>
      ) : (
        <div className="row g-4">
          {filteredJobs.map(job => (
            <div className="col-sm-12 col-md-6 col-lg-4" key={job.id}>
              <JobItem 
                job={job} 
                onApply={handleApply} 
              />
            </div>
          ))}
        </div>
      )}
      
      {selectedJob && (
        <JobDetailsModal 
          job={selectedJob} 
          onApply={handleApply} 
        />
      )}
      
      {jobToApply && (
        <ApplyJobModal 
          job={jobToApply} 
          onClose={closeApplyModal} 
        />
      )}
    </>
  );
};

export default JobList;