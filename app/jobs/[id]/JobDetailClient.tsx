'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { saveApplication, getProfile, getJobById } from '@/lib/data';
import { Job, Application } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, DollarSign, Clock, Building, User, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface JobDetailClientProps {
  initialJob: Job | null;
  jobId: string;
}

export default function JobDetailClient({ initialJob, jobId }: JobDetailClientProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [job, setJob] = useState<Job | null>(initialJob);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    // Fetch job data if not provided
    if (!job && jobId) {
      const foundJob = getJobById(jobId);
      setJob(foundJob);
    }
  }, [job, jobId]);

  useEffect(() => {
    if (user) {
      const profile = getProfile(user.id);
      setHasProfile(!!profile && !!profile.firstName && !!profile.lastName);
    }
  }, [user]);

  const handleApply = async () => {
    if (!user || !job) return;

    if (!hasProfile) {
      alert('Please complete your profile before applying for jobs.');
      router.push('/dashboard');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const application: Application = {
        id: `app-${Date.now()}`,
        jobId: job.id,
        applicantId: user.id,
        applicantName: user.name,
        applicantEmail: user.email,
        coverLetter,
        status: 'pending',
        appliedAt: new Date().toISOString(),
      };

      saveApplication(application);
      setApplicationSuccess(true);
      setShowApplicationForm(false);
      setCoverLetter('');
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToJobs = () => {
    router.push('/jobs');
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-cyan-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <AlertCircle className="mx-auto h-16 w-16 text-red-500 mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Job Not Found</h1>
            <p className="text-gray-600 mb-6">The job you're looking for doesn't exist or has been removed.</p>
            <Button onClick={handleBackToJobs} className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all duration-300 rounded-lg px-6">
              Back to Jobs
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-cyan-50 py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <div className="mb-6">
          <Button 
            onClick={handleBackToJobs}
            className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all duration-300 rounded-lg px-4"
          >
            ← Back to Jobs
          </Button>
        </div>

        {/* Success Message */}
        {applicationSuccess && (
          <Card className="mb-6 border-emerald-200 bg-emerald-50">
            <CardContent className="p-6">
              <div className="flex items-center text-emerald-700">
                <CheckCircle className="h-6 w-6 mr-3" />
                <div>
                  <h3 className="font-semibold">Application Submitted Successfully!</h3>
                  <p className="text-sm">Your application has been sent to the recruiter. You'll receive updates via email.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Job Details */}
          <div className="lg:col-span-2">
            <Card className="mb-6 shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                <div className="flex items-center text-gray-600 mb-2">
                  <Building className="h-5 w-5 mr-2" />
                  <span className="text-lg font-medium">{job.company}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className="text-sm px-3 py-1">{job.type}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="flex items-center text-gray-700">
                    <MapPin className="h-5 w-5 mr-2 text-emerald-600" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <DollarSign className="h-5 w-5 mr-2 text-emerald-600" />
                    <span>ZMW {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()} / month</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Clock className="h-5 w-5 mr-2 text-emerald-600" />
                    <span>Posted {new Date(job.postedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Job Description</h3>
                    <p className="text-gray-700 leading-relaxed">{job.description}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Requirements</h3>
                    <ul className="list-disc pl-6 space-y-2">
                      {job.requirements.map((requirement, index) => (
                        <li key={index} className="text-gray-700">{requirement}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Job Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm font-medium text-gray-500">Industry</span>
                        <p className="text-gray-900">{job.industry}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">Career Level</span>
                        <p className="text-gray-900">{job.career}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">Province</span>
                        <p className="text-gray-900">{job.province}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">Job Type</span>
                        <p className="text-gray-900 capitalize">{job.type}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Application Section */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8 shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Apply for this position</CardTitle>
              </CardHeader>
              <CardContent>
                {!user ? (
                  <div className="text-center">
                    <User className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4">Please sign in to apply for this job.</p>
                    <Link href="/auth/login">
                      <Button className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105 rounded-lg">
                        Sign In to Apply
                      </Button>
                    </Link>
                  </div>
                ) : user.role !== 'jobseeker' ? (
                  <div className="text-center">
                    <AlertCircle className="mx-auto h-12 w-12 text-amber-500 mb-4" />
                    <p className="text-gray-600 mb-4">Only job seekers can apply for positions.</p>
                  </div>
                ) : applicationSuccess ? (
                  <div className="text-center">
                    <CheckCircle className="mx-auto h-12 w-12 text-emerald-500 mb-4" />
                    <p className="text-emerald-700 font-medium">Application submitted successfully!</p>
                  </div>
                ) : showApplicationForm ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="coverLetter" className="text-sm font-medium text-gray-700">
                        Cover Letter (Optional)
                      </Label>
                      <Textarea
                        id="coverLetter"
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        placeholder="Tell the employer why you're the perfect fit for this role..."
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleApply} 
                        disabled={isSubmitting}
                        className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105 rounded-lg"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Application'}
                      </Button>
                      <Button 
                        onClick={() => setShowApplicationForm(false)}
                        className="bg-transparent border-2 border-gray-300 text-gray-600 hover:bg-gray-100 transition-all duration-300 rounded-lg px-4"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                      <h4 className="font-medium text-emerald-800 mb-2">Ready to apply?</h4>
                      <p className="text-sm text-emerald-700">
                        Your profile information will be shared with the employer.
                      </p>
                    </div>
                    <Button 
                      onClick={() => setShowApplicationForm(true)}
                      className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-lg transition-all duration-300 transform hover:scale-105 rounded-lg"
                    >
                      Apply Now
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card className="mt-6 shadow-lg border-0 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">About {job.company}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <Building className="h-4 w-4 mr-2" />
                    <span className="text-sm">Technology Company</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm">{job.location}</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    A leading technology company in Zambia, focused on innovative solutions 
                    and creating opportunities for local talent.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
