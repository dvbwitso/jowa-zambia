'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { saveJob } from '@/lib/data';
import { Job } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, DollarSign, CheckCircle } from 'lucide-react';

export default function PostJobPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
    requirements: '',
    salaryMin: '',
    salaryMax: '',
    location: '',
    province: '',
    industry: '',
    career: '',
    type: 'full-time' as const
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (!user || user.role !== 'recruiter') {
      router.push('/auth/login');
    }
  }, [user, router]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!formData.title.trim()) newErrors.title = 'Job title is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.description.trim()) newErrors.description = 'Job description is required';
    if (!formData.requirements.trim()) newErrors.requirements = 'Requirements are required';
    if (!formData.salaryMin) newErrors.salaryMin = 'Minimum salary is required';
    if (!formData.salaryMax) newErrors.salaryMax = 'Maximum salary is required';
    if (parseInt(formData.salaryMin) > parseInt(formData.salaryMax)) {
      newErrors.salaryMax = 'Maximum salary must be greater than minimum';
    }
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.province.trim()) newErrors.province = 'Province is required';
    if (!formData.industry) newErrors.industry = 'Industry is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setShowPayment(true);
    }
  };

  const simulatePayment = () => {
    setPaymentStatus('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      // 90% success rate for demo
      const success = Math.random() > 0.1;
      
      if (success) {
        setPaymentStatus('success');
        
        // Create and save job
        const job: Job = {
          id: Date.now().toString(),
          title: formData.title,
          company: formData.company,
          description: formData.description,
          requirements: formData.requirements.split('\n').filter(req => req.trim()),
          salary: {
            min: parseInt(formData.salaryMin),
            max: parseInt(formData.salaryMax),
            currency: 'ZMW'
          },
          location: formData.location,
          province: formData.province,
          industry: formData.industry,
          career: formData.career,
          type: formData.type,
          recruiterId: user!.id,
          postedAt: new Date().toISOString(),
          applications: [],
          isActive: true
        };
        
        saveJob(job);
        
        // Redirect to dashboard after success
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        setPaymentStatus('failed');
      }
    }, 2000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!user || user.role !== 'recruiter') {
    return null;
  }

  if (showPayment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-yellow-50 to-gray-50 relative overflow-hidden">
        {/* Floating background elements */}
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-400/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-1/3 right-20 w-40 h-40 bg-yellow-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-emerald-400/30 rounded-full blur-xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-xl shadow-lg mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
              Complete Payment
            </h1>
            <p className="text-gray-600 mt-2">Secure payment for your job posting</p>
          </div>

          <Card className="backdrop-blur-lg bg-white/95 border-0 shadow-2xl shadow-emerald-500/10 rounded-2xl">
            <CardContent className="p-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-emerald-50 to-yellow-50 p-6 rounded-2xl border border-emerald-100 mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Payment Summary</h3>
                  <p className="text-gray-600 mb-4">Job posting for: {formData.title}</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
                    ZMW 150
                  </p>
                </div>
                
                {paymentStatus === 'idle' && (
                  <>
                    <p className="text-gray-600 mb-6">Ready to complete your payment?</p>
                    <div className="flex gap-4 justify-center">
                      <Button 
                        onClick={simulatePayment}
                        className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all duration-300 rounded-xl px-8"
                      >
                        Pay Now
                      </Button>
                      <Button 
                        onClick={() => setShowPayment(false)}
                        className="bg-transparent border-2 border-gray-400 text-gray-600 hover:bg-gray-400 hover:text-white transition-all duration-300 rounded-xl px-8"
                      >
                        Cancel
                      </Button>
                    </div>
                  </>
                )}
                
                {paymentStatus === 'processing' && (
                  <>
                    <p className="text-gray-600 mb-6">Processing payment...</p>
                    <div className="flex justify-center mb-6">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
                    </div>
                  </>
                )}
                
                {paymentStatus === 'success' && (
                  <>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-full shadow-lg mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent mb-4">
                      Payment Successful!
                    </h3>
                    <p className="text-gray-600 mb-6">Your job posting is being created...</p>
                  </>
                )}
                
                {paymentStatus === 'failed' && (
                  <>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500 rounded-full shadow-lg mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-red-600 mb-4">Payment Failed</h3>
                    <p className="text-gray-600 mb-6">There was an issue processing your payment. Please try again.</p>
                    <div className="flex gap-4 justify-center">
                      <Button 
                        onClick={() => setPaymentStatus('idle')}
                        className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all duration-300 rounded-xl px-6"
                      >
                        Try Again
                      </Button>
                      <Button 
                        onClick={() => setShowPayment(false)}
                        className="bg-transparent border-2 border-gray-400 text-gray-600 hover:bg-gray-400 hover:text-white transition-all duration-300 rounded-xl px-6"
                      >
                        Cancel
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-yellow-50 to-gray-50 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-40 h-40 bg-yellow-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-emerald-400/30 rounded-full blur-xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-1/3 w-36 h-36 bg-yellow-400/25 rounded-full blur-xl animate-pulse delay-3000"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-xl shadow-lg mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
            Post a New Job
          </h1>
          <p className="text-gray-600 mt-2 text-lg">Fill out the details to attract the best candidates</p>
        </div>

        <Card className="backdrop-blur-lg bg-white/95 border-0 shadow-2xl shadow-emerald-500/10 rounded-2xl">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="p-2 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
                    Basic Information
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm font-medium text-gray-700">Job Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      placeholder="e.g. Senior Software Developer"
                      className={`h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl ${errors.title ? 'border-red-500' : ''}`}
                    />
                    {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-sm font-medium text-gray-700">Company Name *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Your company name"
                      className={`h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl ${errors.company ? 'border-red-500' : ''}`}
                    />
                    {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium text-gray-700">Job Description *</Label>
                  <Textarea
                    id="description"
                    rows={6}
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
                    className={`border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl resize-none ${errors.description ? 'border-red-500' : ''}`}
                  />
                  {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requirements" className="text-sm font-medium text-gray-700">Requirements *</Label>
                  <Textarea
                    id="requirements"
                    rows={4}
                    value={formData.requirements}
                    onChange={(e) => handleChange('requirements', e.target.value)}
                    placeholder="List each requirement on a new line&#10;• Bachelor's degree in Computer Science&#10;• 3+ years of experience&#10;• Proficiency in JavaScript"
                    className={`border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl resize-none ${errors.requirements ? 'border-red-500' : ''}`}
                  />
                  {errors.requirements && <p className="text-red-500 text-sm mt-1">{errors.requirements}</p>}
                </div>
              </div>

              {/* Job Details */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                  <div className="p-2 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
                    Job Details
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="salaryMin" className="text-sm font-medium text-gray-700">Minimum Salary (ZMW) *</Label>
                    <Input
                      id="salaryMin"
                      type="number"
                      value={formData.salaryMin}
                      onChange={(e) => handleChange('salaryMin', e.target.value)}
                      placeholder="5000"
                      className={`h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl ${errors.salaryMin ? 'border-red-500' : ''}`}
                    />
                    {errors.salaryMin && <p className="text-red-500 text-sm mt-1">{errors.salaryMin}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="salaryMax" className="text-sm font-medium text-gray-700">Maximum Salary (ZMW) *</Label>
                    <Input
                      id="salaryMax"
                      type="number"
                      value={formData.salaryMax}
                      onChange={(e) => handleChange('salaryMax', e.target.value)}
                      placeholder="8000"
                      className={`h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl ${errors.salaryMax ? 'border-red-500' : ''}`}
                    />
                    {errors.salaryMax && <p className="text-red-500 text-sm mt-1">{errors.salaryMax}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-sm font-medium text-gray-700">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      placeholder="e.g. Lusaka, Zambia"
                      className={`h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl ${errors.location ? 'border-red-500' : ''}`}
                    />
                    {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="province" className="text-sm font-medium text-gray-700">Province *</Label>
                    <Input
                      id="province"
                      value={formData.province}
                      onChange={(e) => handleChange('province', e.target.value)}
                      placeholder="e.g. Lusaka"
                      className={`h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl ${errors.province ? 'border-red-500' : ''}`}
                    />
                    {errors.province && <p className="text-red-500 text-sm mt-1">{errors.province}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-sm font-medium text-gray-700">Job Type *</Label>
                    <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                      <SelectTrigger className="h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full Time</SelectItem>
                        <SelectItem value="part-time">Part Time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="remote">Remote</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="industry" className="text-sm font-medium text-gray-700">Industry *</Label>
                    <Select value={formData.industry} onValueChange={(value) => handleChange('industry', value)}>
                      <SelectTrigger className={`h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl ${errors.industry ? 'border-red-500' : ''}`}>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none" disabled hidden>Select industry</SelectItem>
                        <SelectItem value="Technology">Technology</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="Healthcare">Healthcare</SelectItem>
                        <SelectItem value="Education">Education</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                        <SelectItem value="Human Resources">Human Resources</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.industry && <p className="text-red-500 text-sm mt-1">{errors.industry}</p>}
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="bg-gradient-to-r from-emerald-50 to-yellow-50 p-8 rounded-2xl border border-emerald-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Job Posting Fee</h4>
                    <p className="text-gray-600">30-day listing with full features</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
                      ZMW 150
                    </p>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all duration-300 rounded-xl font-semibold"
                >
                  Continue to Payment
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}