import { Job, Application, Profile, ConsultingService, Rating } from '@/types';

// Storage keys for localStorage
const JOBS_KEY = 'jowa_jobs';
const APPLICATIONS_KEY = 'jowa_applications';
const PROFILES_KEY = 'jowa_profiles';
const CONSULTING_KEY = 'jowa_consulting';
const RATINGS_KEY = 'jowa_ratings';
const ANALYTICS_KEY = 'jowa_analytics';
const SETTINGS_KEY = 'jowa_settings';

// Version for data schema migration
const DATA_VERSION = '1.0.0';

// Error classes for better error handling
export class JOWADataError extends Error {
  constructor(message: string, public code: string) {
    super(message);
    this.name = 'JOWADataError';
  }
}

// Utility function to check if we're in browser environment
function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

// Safe localStorage operations with error handling
function safeGetItem(key: string): string | null {
  if (!isBrowser()) return null;
  
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return null;
  }
}

function safeSetItem(key: string, value: string): boolean {
  if (!isBrowser()) return false;
  
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    if (error instanceof Error && error.name === 'QuotaExceededError') {
      throw new JOWADataError('Storage quota exceeded. Please clear some data.', 'QUOTA_EXCEEDED');
    }
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
}

// Data validation functions
function validateJob(job: Partial<Job>): job is Job {
  return !!(
    job.id &&
    job.title &&
    job.company &&
    job.location &&
    job.salary &&
    job.type &&
    job.description &&
    job.recruiterId
  );
}

function validateApplication(app: Partial<Application>): app is Application {
  return !!(
    app.id &&
    app.jobId &&
    app.applicantId &&
    app.status
  );
}

// Jobs
export function getAllJobs(): Job[] {
  if (typeof window === 'undefined') return [];
  const jobs = localStorage.getItem(JOBS_KEY);
  return jobs ? JSON.parse(jobs) : [];
}

export function saveJob(job: Job): void {
  if (typeof window === 'undefined') return;
  const jobs = getAllJobs();
  const existingIndex = jobs.findIndex(j => j.id === job.id);
  
  if (existingIndex >= 0) {
    jobs[existingIndex] = job;
  } else {
    jobs.push(job);
  }
  
  localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
}

export function getJobsByRecruiterId(recruiterId: string): Job[] {
  return getAllJobs().filter(job => job.recruiterId === recruiterId);
}

export function getJobById(id: string): Job | null {
  return getAllJobs().find(job => job.id === id) || null;
}

// Clear all data (useful for development/testing)
export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(JOBS_KEY);
  localStorage.removeItem(APPLICATIONS_KEY);
  localStorage.removeItem(PROFILES_KEY);
  localStorage.removeItem(CONSULTING_KEY);
  localStorage.removeItem(RATINGS_KEY);
}

// Applications
export function getAllApplications(): Application[] {
  if (typeof window === 'undefined') return [];
  const applications = localStorage.getItem(APPLICATIONS_KEY);
  return applications ? JSON.parse(applications) : [];
}

export function saveApplication(application: Application): void {
  if (typeof window === 'undefined') return;
  const applications = getAllApplications();
  applications.push(application);
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
}

export function getApplicationsByJobId(jobId: string): Application[] {
  return getAllApplications().filter(app => app.jobId === jobId);
}

export function getApplicationsByUserId(userId: string): Application[] {
  return getAllApplications().filter(app => app.applicantId === userId);
}

// Profiles
export function getProfile(userId: string): Profile | null {
  if (typeof window === 'undefined') return null;
  const profiles = localStorage.getItem(PROFILES_KEY);
  const allProfiles: Profile[] = profiles ? JSON.parse(profiles) : [];
  return allProfiles.find(p => p.userId === userId) || null;
}

export function saveProfile(profile: Profile): void {
  if (typeof window === 'undefined') return;
  const profiles = localStorage.getItem(PROFILES_KEY);
  const allProfiles: Profile[] = profiles ? JSON.parse(profiles) : [];
  
  const existingIndex = allProfiles.findIndex(p => p.userId === profile.userId);
  
  if (existingIndex >= 0) {
    allProfiles[existingIndex] = profile;
  } else {
    allProfiles.push(profile);
  }
  
  localStorage.setItem(PROFILES_KEY, JSON.stringify(allProfiles));
}

// Consulting Services
export function getAllConsultingServices(): ConsultingService[] {
  if (typeof window === 'undefined') return [];
  const services = localStorage.getItem(CONSULTING_KEY);
  return services ? JSON.parse(services) : [];
}

export function saveConsultingService(service: ConsultingService): void {
  if (typeof window === 'undefined') return;
  const services = getAllConsultingServices();
  const existingIndex = services.findIndex(s => s.id === service.id);
  
  if (existingIndex >= 0) {
    services[existingIndex] = service;
  } else {
    services.push(service);
  }
  
  localStorage.setItem(CONSULTING_KEY, JSON.stringify(services));
}

export function getConsultingServicesByCompanyId(companyId: string): ConsultingService[] {
  return getAllConsultingServices().filter(service => service.companyId === companyId);
}

// Ratings
export function getAllRatings(): Rating[] {
  if (typeof window === 'undefined') return [];
  const ratings = localStorage.getItem(RATINGS_KEY);
  return ratings ? JSON.parse(ratings) : [];
}

export function saveRating(rating: Rating): void {
  if (typeof window === 'undefined') return;
  const ratings = getAllRatings();
  ratings.push(rating);
  localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
}

export function getRatingsByUserId(userId: string): Rating[] {
  return getAllRatings().filter(rating => rating.toUserId === userId);
}

export function calculateUserRating(userId: string): { rating: number; count: number } {
  const userRatings = getRatingsByUserId(userId);
  if (userRatings.length === 0) return { rating: 0, count: 0 };
  
  const totalRating = userRatings.reduce((sum, rating) => sum + rating.rating, 0);
  return {
    rating: Math.round((totalRating / userRatings.length) * 10) / 10,
    count: userRatings.length
  };
}

// Professional utility functions for production use

// Get storage statistics
export function getStorageStats(): {
  totalJobs: number;
  totalApplications: number;
  totalProfiles: number;
  totalServices: number;
  totalRatings: number;
  storageUsed: string;
  lastUpdated: string;
} {
  const jobs = getAllJobs();
  const applications = getAllApplications();
  const profiles = getAllProfiles();
  const services = getAllConsultingServices();
  const ratings = getAllRatings();
  
  // Estimate storage usage
  const totalData = JSON.stringify({
    jobs,
    applications,
    profiles,
    services,
    ratings
  });
  
  return {
    totalJobs: jobs.length,
    totalApplications: applications.length,
    totalProfiles: profiles.length,
    totalServices: services.length,
    totalRatings: ratings.length,
    storageUsed: `${Math.round(totalData.length / 1024)} KB`,
    lastUpdated: new Date().toISOString()
  };
}

// Export all data for backup
export function exportAllData(): string {
  const data = {
    version: DATA_VERSION,
    timestamp: new Date().toISOString(),
    jobs: getAllJobs(),
    applications: getAllApplications(),
    profiles: getAllProfiles(),
    consultingServices: getAllConsultingServices(),
    ratings: getAllRatings()
  };
  
  return JSON.stringify(data, null, 2);
}

// Import data from backup
export function importAllData(jsonData: string): boolean {
  try {
    const data = JSON.parse(jsonData);
    
    // Validate data structure
    if (!data.version || !data.jobs || !data.applications) {
      throw new JOWADataError('Invalid backup data format', 'INVALID_FORMAT');
    }
    
    // Import each data type
    safeSetItem(JOBS_KEY, JSON.stringify(data.jobs));
    safeSetItem(APPLICATIONS_KEY, JSON.stringify(data.applications));
    safeSetItem(PROFILES_KEY, JSON.stringify(data.profiles || []));
    safeSetItem(CONSULTING_KEY, JSON.stringify(data.consultingServices || []));
    safeSetItem(RATINGS_KEY, JSON.stringify(data.ratings || []));
    
    return true;
  } catch (error) {
    console.error('Failed to import data:', error);
    return false;
  }
}

// Advanced search functionality
export function searchJobs(
  query: string,
  filters?: {
    location?: string;
    type?: string;
    industry?: string;
    salaryMin?: number;
    salaryMax?: number;
    company?: string;
  }
): Job[] {
  const jobs = getAllJobs();
  
  return jobs.filter(job => {
    // Text search in title, company, and description
    const searchText = `${job.title} ${job.company} ${job.description}`.toLowerCase();
    const matchesQuery = !query || searchText.includes(query.toLowerCase());
    
    // Apply filters
    const matchesLocation = !filters?.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = !filters?.type || job.type === filters.type;
    const matchesIndustry = !filters?.industry || job.industry === filters.industry;
    const matchesCompany = !filters?.company || job.company.toLowerCase().includes(filters.company.toLowerCase());
    
    const matchesSalary = (!filters?.salaryMin || job.salary.min >= filters.salaryMin) &&
                         (!filters?.salaryMax || job.salary.max <= filters.salaryMax);
    
    return matchesQuery && matchesLocation && matchesType && matchesIndustry && matchesCompany && matchesSalary;
  });
}

// Get all profiles with optional role filter
export function getAllProfiles(): Profile[] {
  if (!isBrowser()) return [];
  const profiles = safeGetItem(PROFILES_KEY);
  return profiles ? JSON.parse(profiles) : [];
}

// Analytics tracking
export function trackEvent(event: string, data?: any): void {
  if (!isBrowser()) return;
  
  const analytics = safeGetItem(ANALYTICS_KEY);
  const events = analytics ? JSON.parse(analytics) : [];
  
  events.push({
    event,
    data,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href
  });
  
  // Keep only last 1000 events to prevent storage bloat
  if (events.length > 1000) {
    events.splice(0, events.length - 1000);
  }
  
  safeSetItem(ANALYTICS_KEY, JSON.stringify(events));
}

// Get recent activity
export function getRecentActivity(limit: number = 50): any[] {
  if (!isBrowser()) return [];
  
  const analytics = safeGetItem(ANALYTICS_KEY);
  const events = analytics ? JSON.parse(analytics) : [];
  
  return events
    .sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, limit);
}

// Data cleanup - remove old inactive jobs
export function cleanupOldData(): number {
  const jobs = getAllJobs();
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  
  const activeJobs = jobs.filter(job => {
    const jobDate = new Date(job.postedAt);
    return jobDate > sixMonthsAgo || job.isActive;
  });
  
  const removedCount = jobs.length - activeJobs.length;
  
  if (removedCount > 0) {
    safeSetItem(JOBS_KEY, JSON.stringify(activeJobs));
    trackEvent('data_cleanup', { removedJobs: removedCount });
  }
  
  return removedCount;
}

// Seed demo data for development and showcase
export function seedDemoData(): void {
  if (!isBrowser()) return;
  
  // Clear existing data
  clearAllData();
  
  // Demo jobs
  const demoJobs: Job[] = [
    {
      id: 'job-1',
      title: 'Senior Software Developer',
      company: 'TechZambia Solutions',
      location: 'Lusaka',
      province: 'Lusaka',
      salary: { min: 15000, max: 25000, currency: 'ZMW' },
      type: 'full-time',
      industry: 'Technology',
      career: 'Software Development',
      description: 'We are looking for an experienced software developer to join our growing team. You will be responsible for developing and maintaining web applications using modern technologies.',
      requirements: [
        'Bachelor\'s degree in Computer Science',
        '5+ years of experience in web development',
        'Proficiency in JavaScript, React, and Node.js',
        'Experience with databases (PostgreSQL, MongoDB)',
        'Strong problem-solving skills'
      ],
      recruiterId: 'recruiter-1',
      postedAt: '2025-08-20T10:00:00Z',
      applications: [],
      isActive: true
    },
    {
      id: 'job-2',
      title: 'Marketing Manager',
      company: 'Zambian Airways',
      location: 'Lusaka',
      province: 'Lusaka',
      salary: { min: 12000, max: 18000, currency: 'ZMW' },
      type: 'full-time',
      industry: 'Aviation',
      career: 'Marketing',
      description: 'Join our marketing team to develop and implement strategic marketing campaigns that promote our airline services across Zambia and the region.',
      requirements: [
        'Bachelor\'s degree in Marketing or related field',
        '3+ years of marketing experience',
        'Experience in digital marketing',
        'Strong communication skills',
        'Knowledge of local market dynamics'
      ],
      recruiterId: 'recruiter-2',
      postedAt: '2025-08-25T14:30:00Z',
      applications: [],
      isActive: true
    }
  ];
  
  demoJobs.forEach(job => saveJob(job));
  
  // Demo consulting services
  const demoServices: ConsultingService[] = [
    {
      id: 'service-1',
      companyId: 'consulting-1',
      title: 'Business Process Optimization',
      description: 'Comprehensive analysis and optimization of your business processes to improve efficiency and reduce costs.',
      category: 'Business Consulting',
      pricing: { type: 'project', amount: 25000, currency: 'ZMW' },
      skills: ['Business Analysis', 'Process Optimization', 'Project Management'],
      portfolio: ['Completed 50+ optimization projects', 'Average 30% efficiency improvement'],
      isActive: true,
      createdAt: '2025-08-15T09:00:00Z'
    }
  ];
  
  demoServices.forEach(service => saveConsultingService(service));
  
  trackEvent('demo_data_seeded', { jobCount: demoJobs.length, serviceCount: demoServices.length });
}

// Validate data integrity
export function validateDataIntegrity(): {
  isValid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  try {
    // Validate jobs
    const jobs = getAllJobs();
    jobs.forEach((job, index) => {
      if (!validateJob(job)) {
        errors.push(`Invalid job at index ${index}: missing required fields`);
      }
    });
    
    // Validate applications
    const applications = getAllApplications();
    applications.forEach((app, index) => {
      if (!validateApplication(app)) {
        errors.push(`Invalid application at index ${index}: missing required fields`);
      }
      
      // Check if referenced job exists
      const jobExists = jobs.some(job => job.id === app.jobId);
      if (!jobExists) {
        warnings.push(`Application ${app.id} references non-existent job ${app.jobId}`);
      }
    });
    
  } catch (error) {
    errors.push(`Data corruption detected: ${error}`);
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}