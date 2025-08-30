import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Job, JobApplication } from '../types/Job';
import { applyJob } from '../redux/jobSlice';

interface ApplyJobModalProps {
  job: Job;
  onClose: () => void;
}

const ApplyJobModal: React.FC<ApplyJobModalProps> = ({ job, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState<Omit<JobApplication, 'jobId'>>({ 
    firstName: '', 
    lastName: '', 
    email: '', 
    aboutMe: '' 
  });
  const [charCount, setCharCount] = useState(formData.aboutMe.length);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Check character limit for aboutMe field
    if (name === 'aboutMe' && value.length > 250) {
      return;
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Update character count for aboutMe field
    if (name === 'aboutMe') {
      setCharCount(value.length);
    }
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.aboutMe.trim()) {
      newErrors.aboutMe = 'Please tell us about yourself';
    } else if (formData.aboutMe.length < 50) {
      newErrors.aboutMe = 'Please provide at least 50 characters';
    } else if (formData.aboutMe.length > 250) {
      newErrors.aboutMe = 'Maximum 250 characters allowed';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate API call delay
      setTimeout(() => {
        dispatch(applyJob({
          jobId: job.id,
          ...formData
        }));
        setIsSubmitting(false);
        onClose();
      }, 1000);
    }
  };

  return (
    <>
      <div className="modal-backdrop fade show"></div>
      <div className="modal fade show d-block" tabIndex={-1} role="dialog">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content apply-job-modal">
            <div className="modal-header">
              <h4 className="modal-title">
                <i className="bi bi-send me-2"></i>
                Apply for {job.title}
              </h4>
              <button 
                type="button" 
                className="btn-close" 
                onClick={onClose}
                aria-label="Close"
                disabled={isSubmitting}
              ></button>
            </div>
            
            <div className="modal-body">
              <div className="job-apply-info">
                <div className="company-badge">
                  <i className="bi bi-building"></i>
                </div>
                <div>
                  <h5>{job.company}</h5>
                  <p className="text-muted">{job.title}</p>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="application-form">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="firstName" className="form-label">
                      First Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.firstName && (
                      <div className="invalid-feedback">{errors.firstName}</div>
                    )}
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label htmlFor="lastName" className="form-label">
                      Last Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                    {errors.lastName && (
                      <div className="invalid-feedback">{errors.lastName}</div>
                    )}
                  </div>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>
                
                <div className="mb-3">
                  <label htmlFor="aboutMe" className="form-label">
                    About Me <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className={`form-control ${errors.aboutMe ? 'is-invalid' : ''}`}
                    id="aboutMe"
                    name="aboutMe"
                    rows={5}
                    value={formData.aboutMe}
                    onChange={handleChange}
                    placeholder="Tell us about your experience, skills, and why you're interested in this position..."
                    disabled={isSubmitting}
                  ></textarea>
                  {errors.aboutMe && (
                    <div className="invalid-feedback">{errors.aboutMe}</div>
                  )}
                  <div className="form-text d-flex justify-content-between">
                    <span>
                      <i className="bi bi-info-circle me-1"></i>
                      Minimum 50 characters required, maximum 250
                    </span>
                    <span className={charCount > 230 ? (charCount > 250 ? 'text-danger' : 'text-warning') : ''}>
                      {charCount}/250
                    </span>
                  </div>
                </div>
              </form>
            </div>
            
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={onClose}
                disabled={isSubmitting}
              >
                <i className="bi bi-x-circle me-1"></i>
                Cancel
              </button>
              <button 
                type="button" 
                className="btn btn-primary" 
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="bi bi-send me-1"></i>
                    Submit Application
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ApplyJobModal;