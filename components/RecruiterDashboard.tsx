'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getJobsByRecruiterId, getApplicationsByJobId } from '@/lib/data';
import { Job, Application } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Plus, Briefcase, Users, Eye, MapPin, DollarSign } from 'lucide-react';

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<{ [key: string]: Application[] }>({});

  useEffect(() => {
    if (user) {
      const userJobs = getJobsByRecruiterId(user.id);
      setJobs(userJobs);
      
      // Get applications for each job
      const jobApplications: { [key: string]: Application[] } = {};
      userJobs.forEach(job => {
        jobApplications[job.id] = getApplicationsByJobId(job.id);
      });
      setApplications(jobApplications);
    }
  }, [user]);

  const totalApplications = Object.values(applications).flat().length;
  const activeJobs = jobs.filter(job => job.isActive).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="mb-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
            Recruiter Dashboard
          </h1>
          <p className="text-xl text-gray-600">Welcome back, {user?.name}! Manage your job postings and applications</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="group">
          <Card className="border border-gray-200 shadow-sm bg-white rounded-xl hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <Briefcase className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Active Jobs</p>
                  <p className="text-2xl font-semibold text-gray-900">{activeJobs}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="group">
          <Card className="border border-gray-200 shadow-sm bg-white rounded-xl hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <Users className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Total Applications</p>
                  <p className="text-2xl font-semibold text-gray-900">{totalApplications}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="group">
          <Card className="border border-gray-200 shadow-sm bg-white rounded-xl hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <Eye className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Total Jobs</p>
                  <p className="text-2xl font-semibold text-gray-900">{jobs.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-12 text-center">
        <Link href="/post-job">
          <Button className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white font-semibold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-lg">
            <Plus className="mr-3 h-6 w-6" />
            Post New Job
          </Button>
        </Link>
      </div>

      {/* Jobs List */}
      <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden">
        <CardHeader className="pb-8 pt-10 px-10">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Your Posted Jobs
          </CardTitle>
        </CardHeader>
        <CardContent className="px-10 pb-10">
          {jobs.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-r from-emerald-100 to-yellow-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Briefcase className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No jobs posted yet</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">Start building your team by posting your first job opening.</p>
              <Link href="/post-job">
                <Button className="bg-transparent border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  Post Your First Job
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job) => (
                <div key={job.id} className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:border-emerald-200">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{job.title}</h3>
                      <div className="flex items-center space-x-6 text-gray-600">
                        <div className="flex items-center">
                          <MapPin className="h-5 w-5 mr-2 text-emerald-600" />
                          <span className="font-medium">{job.location}</span>
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="h-5 w-5 mr-2 text-yellow-600" />
                          <span className="font-medium">ZMW {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        variant={job.isActive ? "default" : "secondary"}
                        className={`px-4 py-2 rounded-xl font-semibold ${
                          job.isActive 
                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {job.isActive ? "Active" : "Inactive"}
                      </Badge>
                      <Badge variant="outline" className="px-4 py-2 rounded-xl font-semibold border-blue-200 text-blue-700 bg-blue-50">
                        {applications[job.id]?.length || 0} applications
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed line-clamp-2">{job.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-500 font-medium">
                      Posted {new Date(job.postedAt).toLocaleDateString()}
                    </p>
                    <div className="flex space-x-3">
                      <Link href={`/jobs/${job.id}`}>
                        <Button variant="outline" size="sm" className="border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-xl px-4 py-2 font-medium transition-all duration-300">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </Link>
                      <Link href={`/jobs/${job.id}/applications`}>
                        <Button size="sm" className="bg-transparent border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white rounded-xl px-4 py-2 font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                          View Applications ({applications[job.id]?.length || 0})
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}