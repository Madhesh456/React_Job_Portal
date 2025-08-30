export interface Job {
  id: number;
  title: string;
  company: string;
  experience: number;
  skills: string[];
  description: string;
  applied: boolean;
}

export interface JobApplication {
  jobId: number;
  firstName: string;
  lastName: string;
  email: string;
  aboutMe: string;
}