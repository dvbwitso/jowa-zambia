'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { registerUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Link from 'next/link';
import { Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'jobseeker' as 'recruiter' | 'jobseeker'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    // Validate password strength
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    try {
      const user = registerUser({
        name: formData.name,
        email: formData.email,
        role: formData.role
      });
      
      login(user);
      router.push('/dashboard');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-yellow-200/30 to-emerald-200/30 rounded-full translate-x-32 -translate-y-32 blur-3xl"></div>
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-br from-emerald-200/30 to-yellow-200/30 rounded-full -translate-x-32 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/2 w-80 h-80 bg-gradient-to-tl from-yellow-200/20 to-emerald-200/20 rounded-full translate-x-1/2 translate-y-32 blur-3xl"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen py-12 px-4">
        {/* Main Card */}
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden">
            <CardHeader className="text-center pb-8 pt-12">
              {/* Logo */}
              <div className="flex justify-center mb-8">
                <div className="p-4 bg-orange-500 rounded-2xl shadow-xl">
                  <span className="text-white font-bold text-2xl">JW</span>
                </div>
              </div>
              
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
                Join JOWA
              </CardTitle>
              <p className="text-gray-600 text-lg">Create your account to get started</p>
            </CardHeader>
            
            <CardContent className="px-8 pb-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="flex items-center space-x-3 text-red-600 bg-red-50 p-4 rounded-2xl border border-red-100">
                    <AlertCircle size={20} className="flex-shrink-0" />
                    <span className="text-sm font-medium">{error}</span>
                  </div>
                )}
                
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-gray-700 font-medium text-sm">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="pl-12 h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400 text-base"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-gray-700 font-medium text-sm">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="pl-12 h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400 text-base"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <Label className="text-gray-700 font-medium text-sm">I am a:</Label>
                  <RadioGroup
                    value={formData.role}
                    onValueChange={(value) => handleChange('role', value)}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all duration-200">
                      <RadioGroupItem value="jobseeker" id="jobseeker" className="text-emerald-600" />
                      <Label htmlFor="jobseeker" className="cursor-pointer text-gray-700 font-medium">Job Seeker</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all duration-200">
                      <RadioGroupItem value="recruiter" id="recruiter" className="text-emerald-600" />
                      <Label htmlFor="recruiter" className="cursor-pointer text-gray-700 font-medium">Recruiter</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all duration-200">
                      <RadioGroupItem value="consulting" id="consulting" className="text-emerald-600" />
                      <Label htmlFor="consulting" className="cursor-pointer text-gray-700 font-medium">Consulting Company</Label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="password" className="text-gray-700 font-medium text-sm">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      className="pl-12 h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400 text-base"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="confirmPassword" className="text-gray-700 font-medium text-sm">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      className="pl-12 h-14 rounded-xl border-gray-200 focus:border-emerald-300 focus:ring-emerald-200 text-gray-900 placeholder-gray-400 text-base"
                      required
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full h-14 bg-transparent border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 text-base"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </form>
              
              <div className="text-center mt-8">
                <p className="text-gray-600">
                  Already have an account?{' '}
                  <Link href="/auth/login" className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors duration-200">
                    Sign in
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}