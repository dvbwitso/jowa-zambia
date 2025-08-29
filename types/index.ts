export interface User {
  id: string;
  email: string;
  name: string;
  role: 'recruiter' | 'jobseeker' | 'consulting';
  createdAt: string;
  rating?: number;
  totalRatings?: number;
  verified?: boolean;
  companyName?: string;
  companyWebsite?: string;
  skills?: string[];
  resumeUrl?: string;
  serviceDescription?: string;
  hourlyRate?: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  requirements: string[];
  salary: {
    min: number;
    max: number;
    currency: 'ZMW';
  };
  location: string;
  province: string;
  industry: string;
  career: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote' | 'consulting';
  recruiterId: string;
  postedAt: string;
  applications: Application[];
  isActive: boolean;
  acceptsConsulting?: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  coverLetter: string;
  appliedAt: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected' | 'hired';
  rating?: number;
  feedback?: string;
}

export interface Profile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone: string;
  location: string;
  province: string;
  skills: string[];
  experience: string;
  education: string;
  summary: string;
  cvUploaded: boolean;
  portfolio?: string;
  hourlyRate?: number;
}

export interface ConsultingService {
  id: string;
  companyId: string;
  title: string;
  description: string;
  category: string;
  pricing: {
    type: 'hourly' | 'project' | 'monthly';
    amount: number;
    currency: 'ZMW';
  };
  skills: string[];
  portfolio: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Rating {
  id: string;
  fromUserId: string;
  toUserId: string;
  jobId: string;
  rating: number;
  feedback: string;
  createdAt: string;
}

export interface PaymentSimulation {
  amount: number;
  currency: 'ZMW';
  status: 'pending' | 'success' | 'failed';
  jobId: string;
  recruiterId: string;
}

export interface DemoStep {
  id: string;
  title: string;
  description: string;
  component: string;
  data?: any;
}