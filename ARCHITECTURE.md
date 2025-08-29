# JOWA Technical Architecture

## 📊 Data Management Strategy

JOWA utilizes **localStorage** as its primary data persistence layer, designed for demonstration, development, and single-user scenarios. This approach provides several advantages for a showcase project.

## 🏗 Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   State Mgmt    │    │   Data Layer    │
│   (Next.js)     │◄──►│ (React Context) │◄──►│  (localStorage) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Components Breakdown

#### Frontend Layer
- **Next.js 13.5.1** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** + **Radix UI** for styling
- **Client-side routing** and navigation

#### State Management
- **React Context API** for global state
- **Custom hooks** for data operations
- **Real-time UI updates** without page refreshes

#### Data Persistence
- **localStorage** for browser-based storage
- **JSON serialization** for complex data types
- **Automatic data synchronization** across components

## 🗄 Data Schema

### Jobs Schema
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
```

### Applications Schema
```typescript
interface Application {
  id: string;
  jobId: string;
  jobSeekerId: string;
  status: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired';
  coverLetter: string;
  resume: string; // Base64 or file path
  appliedAt: string;
  updatedAt: string;
}
```

### User Profiles Schema
```typescript
interface Profile {
  id: string;
  userId: string;
  role: 'job_seeker' | 'recruiter' | 'consulting';
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    location: string;
  };
  professionalInfo: {
    title: string;
    company?: string;
    experience: string;
    skills: string[];
    education: string;
    portfolio?: string;
  };
  preferences: {
    jobTypes: string[];
    salaryRange: { min: number; max: number };
    locations: string[];
  };
  createdAt: string;
  updatedAt: string;
}
```

## 🔧 Data Operations

### Core Functions (`/lib/data.ts`)

#### Job Management
```typescript
// Retrieve all jobs
getAllJobs(): Job[]

// Save/update a job
saveJob(job: Job): void

// Get jobs by recruiter
getJobsByRecruiterId(recruiterId: string): Job[]

// Get single job
getJobById(id: string): Job | null

// Delete job
deleteJob(id: string): void
```

#### Application Management
```typescript
// Submit application
submitApplication(application: Application): void

// Get applications by job seeker
getApplicationsByJobSeeker(jobSeekerId: string): Application[]

// Get applications for a job
getApplicationsByJob(jobId: string): Application[]

// Update application status
updateApplicationStatus(id: string, status: ApplicationStatus): void
```

#### Profile Management
```typescript
// Save user profile
saveProfile(profile: Profile): void

// Get user profile
getProfile(userId: string): Profile | null

// Update profile sections
updateProfileSection(userId: string, section: string, data: any): void
```

### Data Validation

All data operations include validation using **Zod schemas**:

```typescript
import { z } from 'zod';

const JobSchema = z.object({
  title: z.string().min(3).max(100),
  company: z.string().min(2).max(50),
  salary: z.object({
    min: z.number().positive(),
    max: z.number().positive(),
    currency: z.literal('ZMW'),
  }),
  // ... other validations
});
```

## 🔄 State Synchronization

### React Context Integration

```typescript
// AuthContext.tsx
const AuthContext = createContext({
  user: null,
  login: (credentials) => {},
  logout: () => {},
  updateProfile: (data) => {},
});

// JobContext.tsx (if needed)
const JobContext = createContext({
  jobs: [],
  applications: [],
  addJob: (job) => {},
  applyToJob: (application) => {},
});
```

### Real-time Updates

```typescript
// Custom hook for automatic data sync
function useLocalStorageSync<T>(key: string, defaultValue: T) {
  const [data, setData] = useState<T>(defaultValue);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, [key]);

  const updateData = useCallback((newData: T) => {
    setData(newData);
    localStorage.setItem(key, JSON.stringify(newData));
  }, [key]);

  return [data, updateData] as const;
}
```

## 🚀 Performance Optimizations

### Data Caching Strategy

```typescript
class DataCache {
  private cache = new Map();
  private ttl = 5 * 60 * 1000; // 5 minutes

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    
    return item.data;
  }

  set<T>(key: string, data: T): void {
    this.cache.set(key, {
      data,
      expiry: Date.now() + this.ttl,
    });
  }
}
```

### Optimized Queries

```typescript
// Indexed searching for better performance
function searchJobs(query: string, filters: JobFilters): Job[] {
  const jobs = getAllJobs();
  
  return jobs.filter(job => {
    // Text search optimization
    const searchText = `${job.title} ${job.company} ${job.description}`.toLowerCase();
    const matchesQuery = searchText.includes(query.toLowerCase());
    
    // Filter optimization
    const matchesFilters = (
      (!filters.location || job.location === filters.location) &&
      (!filters.type || job.type === filters.type) &&
      (!filters.salaryRange || (
        job.salary.min >= filters.salaryRange.min &&
        job.salary.max <= filters.salaryRange.max
      ))
    );
    
    return matchesQuery && matchesFilters;
  });
}
```

## 📱 Cross-Tab Synchronization

```typescript
// Listen for localStorage changes across tabs
useEffect(() => {
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === 'jowa_jobs' && e.newValue) {
      const updatedJobs = JSON.parse(e.newValue);
      setJobs(updatedJobs);
    }
  };

  window.addEventListener('storage', handleStorageChange);
  return () => window.removeEventListener('storage', handleStorageChange);
}, []);
```

## 🔒 Data Security & Privacy

### Local Data Protection

```typescript
// Simple encryption for sensitive data (demo purposes)
function encryptData(data: string): string {
  return btoa(data); // Basic base64 encoding
}

function decryptData(encryptedData: string): string {
  return atob(encryptedData);
}

// Secure storage for sensitive information
function setSecureItem(key: string, value: any): void {
  const encrypted = encryptData(JSON.stringify(value));
  localStorage.setItem(`secure_${key}`, encrypted);
}
```

### Data Cleanup

```typescript
// Automatic cleanup of old data
function cleanupOldData(): void {
  const cutoffDate = new Date();
  cutoffDate.setMonth(cutoffDate.getMonth() - 6); // 6 months old
  
  const jobs = getAllJobs();
  const activeJobs = jobs.filter(job => 
    new Date(job.createdAt) > cutoffDate && job.status === 'active'
  );
  
  localStorage.setItem('jowa_jobs', JSON.stringify(activeJobs));
}
```

## 🧪 Testing Strategy

### Data Operation Tests

```typescript
// Example test for job operations
describe('Job Data Operations', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('should save and retrieve job', () => {
    const testJob: Job = {
      id: 'test-1',
      title: 'Software Developer',
      company: 'TechZambia',
      // ... other fields
    };

    saveJob(testJob);
    const retrieved = getJobById('test-1');
    
    expect(retrieved).toEqual(testJob);
  });

  test('should filter jobs by recruiter', () => {
    // Test implementation
  });
});
```

## 🔄 Migration Path

### Future Database Integration

When ready to move to a database:

```typescript
// Abstract data layer
interface DataProvider {
  getJobs(): Promise<Job[]>;
  saveJob(job: Job): Promise<void>;
  // ... other methods
}

// localStorage implementation
class LocalStorageProvider implements DataProvider {
  async getJobs(): Promise<Job[]> {
    return getAllJobs();
  }
  // ... implementations
}

// Future database implementation
class DatabaseProvider implements DataProvider {
  async getJobs(): Promise<Job[]> {
    return await db.jobs.findMany();
  }
  // ... implementations
}
```

## 📊 Analytics & Monitoring

### Usage Tracking

```typescript
// Track user interactions for insights
function trackEvent(event: string, data?: any): void {
  const events = JSON.parse(localStorage.getItem('jowa_analytics') || '[]');
  events.push({
    event,
    data,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
  });
  
  // Keep only last 1000 events
  if (events.length > 1000) {
    events.splice(0, events.length - 1000);
  }
  
  localStorage.setItem('jowa_analytics', JSON.stringify(events));
}
```

## 💡 Best Practices

### Data Consistency
- Always validate data before storage
- Use TypeScript interfaces for type safety
- Implement error handling for all operations
- Maintain data schema versioning

### Performance
- Implement pagination for large datasets
- Use debouncing for search operations
- Cache frequently accessed data
- Minimize localStorage operations

### User Experience
- Provide loading states during operations
- Implement optimistic updates
- Show clear error messages
- Enable offline functionality

---

This localStorage-based architecture provides a solid foundation for the JOWA platform while maintaining simplicity and performance for demonstration purposes.
