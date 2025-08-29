# JOWA API Documentation

## 📋 Overview

JOWA uses localStorage as its data persistence layer. This document outlines all available data operations and their usage patterns.

## 🏗 Data Storage Structure

### Storage Keys
- `jowa_jobs` - Job listings data
- `jowa_applications` - Job applications data  
- `jowa_profiles` - User profiles data
- `jowa_consulting` - Consulting services data
- `jowa_ratings` - User ratings and reviews data
- `jowa_users` - User authentication data

## 🔧 Core API Functions

### Job Management API

#### `getAllJobs()`
Retrieves all job listings from localStorage.

**Returns:** `Job[]`

**Example:**
```typescript
const jobs = getAllJobs();
console.log(`Found ${jobs.length} jobs`);
```

#### `saveJob(job: Job)`
Saves or updates a job listing.

**Parameters:**
- `job: Job` - Complete job object

**Returns:** `void`

**Example:**
```typescript
const newJob: Job = {
  id: generateId(),
  title: "Software Developer",
  company: "TechZambia",
  location: "Lusaka",
  salary: { min: 8000, max: 15000, currency: "ZMW" },
  type: "full-time",
  category: "Technology",
  description: "Looking for a skilled developer...",
  requirements: "Bachelor's degree in Computer Science...",
  benefits: "Health insurance, flexible hours...",
  applicationDeadline: "2025-12-31",
  recruiterId: "recruiter-123",
  status: "active",
  applicantCount: 0,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

saveJob(newJob);
```

#### `getJobsByRecruiterId(recruiterId: string)`
Retrieves all jobs posted by a specific recruiter.

**Parameters:**
- `recruiterId: string` - Unique recruiter identifier

**Returns:** `Job[]`

**Example:**
```typescript
const recruiterJobs = getJobsByRecruiterId("recruiter-123");
```

#### `getJobById(id: string)`
Retrieves a specific job by its ID.

**Parameters:**
- `id: string` - Job identifier

**Returns:** `Job | null`

**Example:**
```typescript
const job = getJobById("job-456");
if (job) {
  console.log(`Job title: ${job.title}`);
}
```

#### `deleteJob(id: string)`
Removes a job from storage.

**Parameters:**
- `id: string` - Job identifier

**Returns:** `void`

**Example:**
```typescript
deleteJob("job-456");
```

### Application Management API

#### `getAllApplications()`
Retrieves all job applications.

**Returns:** `Application[]`

#### `saveApplication(application: Application)`
Saves a new job application.

**Parameters:**
- `application: Application` - Complete application object

**Returns:** `void`

**Example:**
```typescript
const application: Application = {
  id: generateId(),
  jobId: "job-456",
  jobSeekerId: "seeker-789",
  status: "pending",
  coverLetter: "I am very interested in this position...",
  resume: "resume-data-or-url",
  appliedAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

saveApplication(application);
```

#### `getApplicationsByJobSeeker(jobSeekerId: string)`
Get all applications submitted by a job seeker.

**Parameters:**
- `jobSeekerId: string` - Job seeker identifier

**Returns:** `Application[]`

#### `getApplicationsByJob(jobId: string)`
Get all applications for a specific job.

**Parameters:**
- `jobId: string` - Job identifier

**Returns:** `Application[]`

#### `updateApplicationStatus(id: string, status: ApplicationStatus)`
Updates the status of an application.

**Parameters:**
- `id: string` - Application identifier
- `status: ApplicationStatus` - New status

**Returns:** `void`

### Profile Management API

#### `saveProfile(profile: Profile)`
Saves or updates a user profile.

**Parameters:**
- `profile: Profile` - Complete profile object

**Returns:** `void`

#### `getProfile(userId: string)`
Retrieves a user's profile.

**Parameters:**
- `userId: string` - User identifier

**Returns:** `Profile | null`

#### `getAllProfiles()`
Retrieves all user profiles.

**Returns:** `Profile[]`

### Consulting Services API

#### `saveConsultingService(service: ConsultingService)`
Saves a consulting service offering.

**Parameters:**
- `service: ConsultingService` - Service object

**Returns:** `void`

#### `getConsultingServices()`
Retrieves all consulting services.

**Returns:** `ConsultingService[]`

#### `getServicesByCompany(companyId: string)`
Get services offered by a specific company.

**Parameters:**
- `companyId: string` - Company identifier

**Returns:** `ConsultingService[]`

### Ratings & Reviews API

#### `saveRating(rating: Rating)`
Saves a user rating/review.

**Parameters:**
- `rating: Rating` - Rating object

**Returns:** `void`

#### `getRatingsByTarget(targetId: string, targetType: string)`
Get ratings for a specific target (user, company, etc.).

**Parameters:**
- `targetId: string` - Target identifier
- `targetType: string` - Type of target ('user' | 'company' | 'service')

**Returns:** `Rating[]`

#### `getAverageRating(targetId: string, targetType: string)`
Calculate average rating for a target.

**Parameters:**
- `targetId: string` - Target identifier
- `targetType: string` - Type of target

**Returns:** `number`

### Utility Functions

#### `clearAllData()`
Clears all JOWA data from localStorage.

**Returns:** `void`

**⚠️ Warning:** This action is irreversible in localStorage context.

#### `exportData()`
Exports all data as JSON for backup.

**Returns:** `string` - JSON string containing all data

**Example:**
```typescript
const backup = exportData();
localStorage.setItem('jowa_backup', backup);
```

#### `importData(jsonData: string)`
Imports data from JSON backup.

**Parameters:**
- `jsonData: string` - JSON string containing backup data

**Returns:** `void`

#### `getDataStatistics()`
Get statistics about stored data.

**Returns:** `DataStats`

**Example:**
```typescript
const stats = getDataStatistics();
console.log(`Total jobs: ${stats.totalJobs}`);
console.log(`Total applications: ${stats.totalApplications}`);
```

## 🔍 Search & Filter API

### `searchJobs(query: string, filters?: JobFilters)`
Advanced job search with filtering.

**Parameters:**
- `query: string` - Search term
- `filters?: JobFilters` - Optional filter criteria

**Returns:** `Job[]`

**Example:**
```typescript
const results = searchJobs("developer", {
  location: "Lusaka",
  type: "full-time",
  salaryRange: { min: 10000, max: 20000 },
  category: "Technology"
});
```

### `searchProfiles(query: string, role?: UserRole)`
Search user profiles by skills, experience, etc.

**Parameters:**
- `query: string` - Search term
- `role?: UserRole` - Filter by user role

**Returns:** `Profile[]`

## 📊 Analytics API

### `trackEvent(event: string, data?: any)`
Track user events for analytics.

**Parameters:**
- `event: string` - Event name
- `data?: any` - Additional event data

**Returns:** `void`

**Example:**
```typescript
trackEvent('job_view', { jobId: 'job-123', userId: 'user-456' });
trackEvent('application_submitted', { jobId: 'job-123' });
```

### `getAnalytics(dateRange?: DateRange)`
Retrieve analytics data.

**Parameters:**
- `dateRange?: DateRange` - Optional date filter

**Returns:** `AnalyticsData`

## 🔒 Security Functions

### `validateJobData(job: Partial<Job>)`
Validates job data before saving.

**Parameters:**
- `job: Partial<Job>` - Job data to validate

**Returns:** `ValidationResult`

### `sanitizeInput(input: string)`
Sanitizes user input to prevent XSS.

**Parameters:**
- `input: string` - Raw user input

**Returns:** `string` - Sanitized input

## 🔄 Data Synchronization

### `syncWithRemote()`
Placeholder for future remote synchronization.

**Returns:** `Promise<void>`

### `getLastSyncTime()`
Get timestamp of last synchronization.

**Returns:** `string | null`

## 🧪 Development & Testing

### `seedDemoData()`
Populates localStorage with demo data for testing.

**Returns:** `void`

**Example:**
```typescript
// Use in development environment
if (process.env.NODE_ENV === 'development') {
  seedDemoData();
}
```

### `resetToDemo()`
Resets all data and loads fresh demo data.

**Returns:** `void`

### `validateDataIntegrity()`
Checks for data corruption or inconsistencies.

**Returns:** `IntegrityReport`

## 📋 Type Definitions

### Core Types

```typescript
interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: {
    min: number;
    max: number;
    currency: 'ZMW';
  };
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  category: string;
  description: string;
  requirements: string;
  benefits: string;
  applicationDeadline: string;
  recruiterId: string;
  status: 'active' | 'closed' | 'draft';
  applicantCount: number;
  createdAt: string;
  updatedAt: string;
}

interface Application {
  id: string;
  jobId: string;
  jobSeekerId: string;
  status: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired';
  coverLetter: string;
  resume: string;
  appliedAt: string;
  updatedAt: string;
}

interface Profile {
  id: string;
  userId: string;
  role: 'job_seeker' | 'recruiter' | 'consulting';
  personalInfo: PersonalInfo;
  professionalInfo: ProfessionalInfo;
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

interface ConsultingService {
  id: string;
  companyId: string;
  title: string;
  description: string;
  category: string;
  pricing: {
    type: 'fixed' | 'hourly' | 'project';
    amount: number;
    currency: 'ZMW';
  };
  duration: string;
  requirements: string;
  deliverables: string;
  status: 'active' | 'paused';
  createdAt: string;
  updatedAt: string;
}

interface Rating {
  id: string;
  raterId: string;
  targetId: string;
  targetType: 'user' | 'company' | 'service';
  rating: number; // 1-5
  review?: string;
  createdAt: string;
}
```

### Filter Types

```typescript
interface JobFilters {
  location?: string;
  type?: JobType;
  category?: string;
  salaryRange?: {
    min: number;
    max: number;
  };
  datePosted?: 'today' | 'week' | 'month';
  company?: string;
}

interface DateRange {
  start: string;
  end: string;
}
```

## 🚀 Performance Considerations

### Optimization Tips

1. **Batch Operations**: Group multiple saves into single localStorage write
2. **Pagination**: Implement client-side pagination for large datasets
3. **Indexing**: Create in-memory indexes for frequently searched fields
4. **Caching**: Cache frequently accessed data in component state
5. **Lazy Loading**: Load data only when needed

### Storage Limits

- **Browser Limit**: ~5-10MB per domain
- **Current Usage**: Monitor with `getDataStatistics()`
- **Cleanup**: Implement automatic cleanup of old data

## 🐛 Error Handling

### Common Errors

```typescript
try {
  saveJob(jobData);
} catch (error) {
  if (error.name === 'QuotaExceededError') {
    // Handle storage quota exceeded
    console.error('Storage quota exceeded');
  } else if (error.name === 'ValidationError') {
    // Handle data validation error
    console.error('Invalid job data:', error.message);
  }
}
```

### Error Types

- `QuotaExceededError` - localStorage quota exceeded
- `ValidationError` - Data validation failed
- `NotFoundError` - Requested item not found
- `PermissionError` - Operation not allowed for user role

## 📞 Support

For API questions or issues:
- Email: dev@jowa-zambia.com
- Documentation: [docs.jowa-zambia.com/api](https://docs.jowa-zambia.com/api)
- GitHub: [github.com/jowa-team/jowa-zambia](https://github.com/jowa-team/jowa-zambia)

---

**Version:** 1.0.0  
**Last Updated:** August 29, 2025
