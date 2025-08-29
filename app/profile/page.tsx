'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { saveUser } from '@/lib/auth';
import { User } from '@/types';
import { Textarea } from '@/components/ui/textarea';

export default function ProfilePage() {
  const { user, login, isLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<Partial<User>>({});

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login');
    }
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email,
        companyName: user.companyName || '',
        companyWebsite: user.companyWebsite || '',
        skills: user.skills || [],
        resumeUrl: user.resumeUrl || '',
        serviceDescription: user.serviceDescription || '',
        hourlyRate: user.hourlyRate || 0,
      });
    }
  }, [user, isLoading, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()) }));
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      const updatedUser: User = { ...user, ...formData };
      saveUser(updatedUser);
      login(updatedUser);
      toast({
        title: 'Profile Updated',
        description: 'Your profile has been successfully updated.',
      });
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-white flex items-center justify-center">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-yellow-200/20 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-yellow-200/25 to-emerald-200/25 rounded-full translate-x-40 translate-y-40 blur-3xl"></div>
        </div>
        
        <div className="text-center relative z-10">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-white border-t-transparent"></div>
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
            Loading Profile
          </h2>
          <p className="text-gray-600">Preparing your profile...</p>
        </div>
      </div>
    );
  }

  const renderRoleSpecificFields = () => {
    switch (user.role) {
      case 'recruiter':
        return (
          <>
            <div className="space-y-3">
              <Label htmlFor="companyName" className="text-gray-700 font-medium text-sm">Company Name</Label>
              <Input 
                id="companyName" 
                name="companyName" 
                value={formData.companyName} 
                onChange={handleInputChange} 
                className="h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400"
                placeholder="Enter your company name"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="companyWebsite" className="text-gray-700 font-medium text-sm">Company Website</Label>
              <Input 
                id="companyWebsite" 
                name="companyWebsite" 
                value={formData.companyWebsite} 
                onChange={handleInputChange} 
                className="h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400"
                placeholder="https://yourcompany.com"
              />
            </div>
          </>
        );
      case 'jobseeker':
        return (
          <>
            <div className="space-y-3">
              <Label htmlFor="skills" className="text-gray-700 font-medium text-sm">Skills (comma-separated)</Label>
              <Input 
                id="skills" 
                name="skills" 
                value={formData.skills?.join(', ')} 
                onChange={handleSkillsChange} 
                className="h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400"
                placeholder="JavaScript, React, Node.js, Python"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="resumeUrl" className="text-gray-700 font-medium text-sm">Resume URL</Label>
              <Input 
                id="resumeUrl" 
                name="resumeUrl" 
                value={formData.resumeUrl} 
                onChange={handleInputChange} 
                className="h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400"
                placeholder="https://drive.google.com/your-resume"
              />
            </div>
          </>
        );
      case 'consulting':
        return (
          <>
            <div className="space-y-3">
              <Label htmlFor="serviceDescription" className="text-gray-700 font-medium text-sm">Service Description</Label>
              <Textarea 
                id="serviceDescription" 
                name="serviceDescription" 
                value={formData.serviceDescription} 
                onChange={handleInputChange} 
                className="rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400 min-h-[120px]"
                placeholder="Describe your consulting services..."
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="hourlyRate" className="text-gray-700 font-medium text-sm">Hourly Rate (ZMW)</Label>
              <Input 
                id="hourlyRate" 
                name="hourlyRate" 
                type="number" 
                value={formData.hourlyRate} 
                onChange={handleInputChange} 
                className="h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400"
                placeholder="500"
              />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-yellow-200/20 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-bl from-yellow-200/25 to-emerald-200/25 rounded-full translate-x-40 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-gradient-to-tr from-emerald-200/15 to-yellow-200/15 rounded-full -translate-x-1/2 translate-y-36 blur-3xl"></div>
      </div>

      <div className="relative z-10 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
              My Profile
            </h1>
            <p className="text-xl text-gray-600">Update your personal and professional information</p>
          </div>

          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden">
            <CardHeader className="pb-8 pt-12 px-12">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <span className="text-white font-bold text-2xl">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
                </div>
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
                  Profile Settings
                </CardTitle>
                <CardDescription className="text-lg text-gray-600">
                  Keep your profile up to date to get the best experience
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="px-12 pb-12">
              <form onSubmit={handleProfileUpdate} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-gray-700 font-medium text-sm">Full Name</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      required 
                      className="h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-gray-700 font-medium text-sm">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={formData.email} 
                      disabled 
                      className="h-14 rounded-xl bg-gray-50 border-gray-200 text-gray-500"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="role" className="text-gray-700 font-medium text-sm">Role</Label>
                  <Input 
                    id="role" 
                    value={user.role} 
                    disabled 
                    className="h-14 rounded-xl bg-gray-50 border-gray-200 text-gray-500 capitalize"
                  />
                </div>
                
                {/* Role-specific fields with better spacing */}
                <div className="space-y-8">
                  {renderRoleSpecificFields()}
                </div>

                <div className="pt-8">
                  <Button 
                    type="submit" 
                    className="w-full h-16 bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
                  >
                    Update Profile
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
