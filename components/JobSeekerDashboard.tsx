'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getProfile, saveProfile, getApplicationsByUserId, calculateUserRating } from '@/lib/data';
import { Profile, Application } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { User, Briefcase, FileText, Search, Edit, Save, Upload, Star } from 'lucide-react';

export default function JobSeekerDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [userRating, setUserRating] = useState({ rating: 0, count: 0 });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    location: '',
    skills: '',
    experience: '',
    education: '',
    summary: ''
  });

  useEffect(() => {
    if (user) {
      const userProfile = getProfile(user.id);
      const userApplications = getApplicationsByUserId(user.id);
      
      if (userProfile) {
        setProfile(userProfile);
        setEditForm({
          firstName: userProfile.firstName,
          lastName: userProfile.lastName,
          phone: userProfile.phone,
          location: userProfile.location,
          skills: userProfile.skills.join(', '),
          experience: userProfile.experience,
          education: userProfile.education,
          summary: userProfile.summary
        });
      } else {
        // Create empty profile
        const newProfile: Profile = {
          id: Date.now().toString(),
          userId: user.id,
          firstName: '',
          lastName: '',
          phone: '',
          location: '',
          province: '',
          skills: [],
          experience: '',
          education: '',
          summary: '',
          cvUploaded: false
        };
        setProfile(newProfile);
        setIsEditing(true);
      }
      
      setApplications(userApplications);
      
      const rating = calculateUserRating(user.id);
      setUserRating(rating);
    }
  }, [user]);

  const handleSaveProfile = () => {
    if (!user || !profile) return;

    const updatedProfile: Profile = {
      ...profile,
      firstName: editForm.firstName,
      lastName: editForm.lastName,
      phone: editForm.phone,
      location: editForm.location,
      skills: editForm.skills.split(',').map(skill => skill.trim()).filter(skill => skill),
      experience: editForm.experience,
      education: editForm.education,
      summary: editForm.summary
    };

    saveProfile(updatedProfile);
    setProfile(updatedProfile);
    setIsEditing(false);
  };

  const profileCompleteness = () => {
    if (!profile) return 0;
    const fields = [
      profile.firstName,
      profile.lastName,
      profile.phone,
      profile.location,
      profile.skills.length > 0,
      profile.experience,
      profile.education,
      profile.summary
    ];
    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  };

  if (!profile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="mb-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
            Job Seeker Dashboard
          </h1>
          <p className="text-xl text-gray-600">Welcome back, {user?.name}! Manage your career journey</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="group">
          <Card className="border border-gray-200 shadow-sm bg-white rounded-xl hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <User className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Profile Complete</p>
                  <p className="text-2xl font-semibold text-gray-900">{profileCompleteness()}%</p>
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
                  <Briefcase className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Applications</p>
                  <p className="text-2xl font-semibold text-gray-900">{applications.length}</p>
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
                  <FileText className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">CV Status</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {profile.cvUploaded ? 'Uploaded' : 'Missing'}
                  </p>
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
                  <Star className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Rating</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {userRating.rating > 0 ? userRating.rating.toFixed(1) : 'N/A'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-12 text-center space-x-4">
        <Link href="/jobs">
          <Button className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white font-semibold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-lg">
            <Search className="mr-3 h-6 w-6" />
            Browse Jobs
          </Button>
        </Link>
        {!isEditing && (
          <Button variant="outline" onClick={() => setIsEditing(true)} className="border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white rounded-2xl px-8 py-4 font-semibold text-lg transition-all duration-300">
            <Edit className="mr-3 h-6 w-6" />
            Edit Profile
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Card */}
        <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-8 pt-10 px-10">
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              My Profile
            </CardTitle>
            {profileCompleteness() < 100 && (
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 px-4 py-2 rounded-xl font-semibold">
                {100 - profileCompleteness()}% remaining
              </Badge>
            )}
          </CardHeader>
          <CardContent className="px-10 pb-10">
            {isEditing ? (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-gray-700 font-medium text-sm">First Name</Label>
                    <Input
                      id="firstName"
                      value={editForm.firstName}
                      onChange={(e) => setEditForm({...editForm, firstName: e.target.value})}
                      className="mt-2 h-12 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-gray-700 font-medium text-sm">Last Name</Label>
                    <Input
                      id="lastName"
                      value={editForm.lastName}
                      onChange={(e) => setEditForm({...editForm, lastName: e.target.value})}
                      className="mt-2 h-12 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="phone" className="text-gray-700 font-medium text-sm">Phone</Label>
                  <Input
                    id="phone"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                    className="mt-2 h-12 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                  />
                </div>
                
                <div>
                  <Label htmlFor="location" className="text-gray-700 font-medium text-sm">Location</Label>
                  <Input
                    id="location"
                    value={editForm.location}
                    onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                    className="mt-2 h-12 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                  />
                </div>
                
                <div>
                  <Label htmlFor="skills" className="text-gray-700 font-medium text-sm">Skills (comma separated)</Label>
                  <Input
                    id="skills"
                    value={editForm.skills}
                    onChange={(e) => setEditForm({...editForm, skills: e.target.value})}
                    className="mt-2 h-12 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                  />
                </div>
                
                <div>
                  <Label htmlFor="experience" className="text-gray-700 font-medium text-sm">Experience</Label>
                  <Textarea
                    id="experience"
                    value={editForm.experience}
                    onChange={(e) => setEditForm({...editForm, experience: e.target.value})}
                    rows={3}
                    className="mt-2 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                  />
                </div>
                
                <div>
                  <Label htmlFor="education" className="text-gray-700 font-medium text-sm">Education</Label>
                  <Textarea
                    id="education"
                    value={editForm.education}
                    onChange={(e) => setEditForm({...editForm, education: e.target.value})}
                    rows={3}
                    className="mt-2 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                  />
                </div>
                
                <div>
                  <Label htmlFor="summary" className="text-gray-700 font-medium text-sm">Professional Summary</Label>
                  <Textarea
                    id="summary"
                    value={editForm.summary}
                    onChange={(e) => setEditForm({...editForm, summary: e.target.value})}
                    rows={3}
                    className="mt-2 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
                  />
                </div>
                
                <div className="flex space-x-4">
                  <Button onClick={handleSaveProfile} className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                    <Save className="mr-2 h-5 w-5" />
                    Save Profile
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)} className="border-gray-300 hover:border-gray-400 rounded-xl px-6 py-3 font-semibold">
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {profile.firstName || profile.lastName ? (
                  <div className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {profile.firstName} {profile.lastName}
                    </h3>
                    <p className="text-gray-600 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                      {profile.phone}
                    </p>
                    <p className="text-gray-600 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      {profile.location}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <p className="text-gray-500 italic">Complete your profile to get started</p>
                  </div>
                )}
                
                {profile.skills.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-4 text-gray-900">Skills</h4>
                    <div className="flex flex-wrap gap-3">
                      {profile.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-4 py-2 rounded-xl font-medium">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {profile.summary && (
                  <div>
                    <h4 className="font-semibold mb-3 text-gray-900">Professional Summary</h4>
                    <p className="text-gray-700 leading-relaxed bg-gray-50 rounded-2xl p-4">{profile.summary}</p>
                  </div>
                )}
                
                {!profile.cvUploaded && (
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-6">
                    <div className="flex items-center">
                      <Upload className="h-6 w-6 text-yellow-600 mr-3" />
                      <div>
                        <p className="text-yellow-800 font-medium">Upload your CV</p>
                        <p className="text-yellow-700 text-sm">Increase your visibility to employers</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Applications Card */}
        <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden">
          <CardHeader className="pb-8 pt-10 px-10">
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              My Applications
            </CardTitle>
          </CardHeader>
          <CardContent className="px-10 pb-10">
            {applications.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">No applications yet</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">Start your job search by browsing available positions.</p>
                <Link href="/jobs">
                  <Button className="bg-transparent border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                    Browse Jobs
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {applications.map((application) => (
                  <div key={application.id} className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="font-semibold text-gray-900">Job Application</h4>
                      <Badge 
                        variant={
                          application.status === 'accepted' ? 'default' :
                          application.status === 'rejected' ? 'destructive' :
                          'secondary'
                        }
                        className={`px-4 py-2 rounded-xl font-semibold ${
                          application.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' :
                          application.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {application.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-4 font-medium">
                      Applied {new Date(application.appliedAt).toLocaleDateString()}
                    </p>
                    <Link href={`/jobs/${application.jobId}`}>
                      <Button variant="outline" size="sm" className="border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-xl px-4 py-2 font-medium transition-all duration-300">
                        View Job Details
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}