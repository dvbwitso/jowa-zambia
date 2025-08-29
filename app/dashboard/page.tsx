'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import RecruiterDashboard from '@/components/RecruiterDashboard';
import JobSeekerDashboard from '@/components/JobSeekerDashboard';
import ConsultingDashboard from '@/components/ConsultingDashboard';

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, isLoading, router, mounted]);

  if (!mounted || isLoading) {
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
            Loading Dashboard
          </h2>
          <p className="text-gray-600">Preparing your personalized experience...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-yellow-200/20 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-bl from-yellow-200/25 to-emerald-200/25 rounded-full translate-x-40 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-gradient-to-tr from-emerald-200/15 to-yellow-200/15 rounded-full -translate-x-1/2 translate-y-36 blur-3xl"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-200/10 to-purple-200/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10">
        {user.role === 'recruiter' ? (
          <RecruiterDashboard />
        ) : user.role === 'consulting' ? (
          <ConsultingDashboard />
        ) : (
          <JobSeekerDashboard />
        )}
      </div>
    </div>
  );
}