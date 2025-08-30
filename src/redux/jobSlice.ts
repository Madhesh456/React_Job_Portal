import type { Job, JobApplication } from "../types/Job";
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface JobState {
  jobs: Job[];
  selectedJob: Job | null;
  searchTerm: string;
}

const initialState: JobState = {
  jobs: [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechCorp",
      experience: 2,
      skills: ["React", "TypeScript", "Redux"],
      description: "Build scalable web apps using React. We're looking for a passionate developer who can create responsive and user-friendly interfaces. You'll work with our design team to implement UI components and integrate with backend APIs.",
      applied: false,
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "DevSolutions",
      experience: 3,
      skills: ["Node.js", "Express", "MongoDB"],
      description: "Develop REST APIs and server logic. You'll be responsible for designing and implementing efficient backend systems, working with databases, and ensuring high performance and reliability.",
      applied: false,
    },
    {
      id: 3,
      title: "Full Stack Engineer",
      company: "InnoTech",
      experience: 4,
      skills: ["React", "Node.js", "SQL"],
      description: "Work on end-to-end features across our technology stack. You'll collaborate with product managers and designers to build new features from concept to deployment, handling both frontend and backend development.",
      applied: false,
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "RCS Global",
      experience: 5,
      skills: ["Docker", "Kubernetes", "CI/CD", "Jenkins"],
      description: "DevOps skills blend technical expertise in cloud platforms (AWS, Azure, GCP) with automation tools. You'll optimize our deployment pipeline, manage infrastructure, and improve system reliability and scalability.",
      applied: false,
    },
    {
      id: 5,
      title: "UI/UX Designer",
      company: "DesignHub",
      experience: 2,
      skills: ["Figma", "Adobe XD", "User Research"],
      description: "Create intuitive and beautiful user interfaces. You'll conduct user research, create wireframes and prototypes, and work closely with developers to implement your designs.",
      applied: false,
    },
    {
      id: 6,
      title: "Data Scientist",
      company: "DataMinds",
      experience: 3,
      skills: ["Python", "Machine Learning", "SQL"],
      description: "Analyze complex data sets to extract insights. You'll build predictive models, create data visualizations, and communicate findings to stakeholders to drive business decisions.",
      applied: false,
    }
  ],
  selectedJob: null,
  searchTerm: "",
};

export const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    selectJob: (state, action: PayloadAction<Job>) => {
      state.selectedJob = action.payload;
    },
    clearSelectedJob: (state) => {
      state.selectedJob = null;
    },
    applyJob: (state, action: PayloadAction<JobApplication>) => {
      const { jobId } = action.payload;
      const jobIndex = state.jobs.findIndex(job => job.id === jobId);
      
      if (jobIndex !== -1) {
        state.jobs[jobIndex].applied = true;
      }
      
      if (state.selectedJob && state.selectedJob.id === jobId) {
        state.selectedJob.applied = true;
      }
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    }
  },
});

export const { selectJob, clearSelectedJob, applyJob, setSearchTerm } = jobSlice.actions;

export default jobSlice.reducer;