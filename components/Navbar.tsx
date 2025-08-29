'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Briefcase, Menu, X, User, LogOut, Home, Lightbulb, Users, PlusCircle, Sparkles } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-orange-500 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300">
              <Briefcase size={24} className="text-white" />
            </div>
            <span className="text-xl font-bold text-orange-600">
              JOWA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {user ? (
              <>
                {/* Role-based navigation links */}
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-gray-600 hover:text-gray-900 rounded-xl px-4 py-2 font-medium hover:bg-gray-50 transition-all duration-300">
                    <Home size={16} className="mr-2" />
                    Dashboard
                  </Button>
                </Link>
                
                {user.role === 'recruiter' && (
                  <Link href="/post-job">
                    <Button variant="ghost" className="text-gray-600 hover:text-gray-900 rounded-xl px-4 py-2 font-medium hover:bg-gray-50 transition-all duration-300">
                      <PlusCircle size={16} className="mr-2" />
                      Post Job
                    </Button>
                  </Link>
                )}
                
                {(user.role === 'jobseeker' || user.role === 'recruiter') && (
                  <Link href="/jobs">
                    <Button variant="ghost" className="text-gray-600 hover:text-gray-900 rounded-xl px-4 py-2 font-medium hover:bg-gray-50 transition-all duration-300">
                      <Briefcase size={16} className="mr-2" />
                      Jobs
                    </Button>
                  </Link>
                )}
                
                {user.role === 'consulting' && (
                  <Link href="/consulting">
                    <Button variant="ghost" className="text-gray-600 hover:text-gray-900 rounded-xl px-4 py-2 font-medium hover:bg-gray-50 transition-all duration-300">
                      <Lightbulb size={16} className="mr-2" />
                      Consulting
                    </Button>
                  </Link>
                )}

                {/* User Profile Dropdown */}
                <div className="flex items-center space-x-4">
                  <Link href="/profile">
                    <Button variant="ghost" className="text-gray-600 hover:text-gray-900 rounded-xl px-4 py-2 font-medium hover:bg-gray-50 transition-all duration-300">
                      <User size={16} className="mr-2" />
                      {user.name}
                    </Button>
                  </Link>
                  <Button 
                    onClick={handleLogout}
                    variant="ghost"
                    className="text-gray-600 hover:text-red-600 rounded-xl px-4 py-2 font-medium hover:bg-red-50 transition-all duration-300"
                  >
                    <LogOut size={16} className="mr-2" />
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/auth/login">
                  <Button variant="ghost" className="text-gray-600 hover:text-gray-900 rounded-xl px-6 py-2 font-medium hover:bg-gray-50 transition-all duration-300">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button className="bg-gray-900 hover:bg-gray-800 text-white rounded-xl px-6 py-2 font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                    <Sparkles size={16} className="mr-2" />
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              onClick={toggleMenu}
              variant="ghost"
              className="text-gray-600 hover:text-gray-900 rounded-xl p-2"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200/50 bg-white/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-gray-900 rounded-xl px-4 py-3 font-medium hover:bg-gray-50">
                      <Home size={16} className="mr-3" />
                      Dashboard
                    </Button>
                  </Link>
                  
                  {user.role === 'recruiter' && (
                    <Link href="/post-job" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-gray-900 rounded-xl px-4 py-3 font-medium hover:bg-gray-50">
                        <PlusCircle size={16} className="mr-3" />
                        Post Job
                      </Button>
                    </Link>
                  )}
                  
                  {(user.role === 'jobseeker' || user.role === 'recruiter') && (
                    <Link href="/jobs" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-gray-900 rounded-xl px-4 py-3 font-medium hover:bg-gray-50">
                        <Briefcase size={16} className="mr-3" />
                        Jobs
                      </Button>
                    </Link>
                  )}
                  
                  {user.role === 'consulting' && (
                    <Link href="/consulting" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-gray-900 rounded-xl px-4 py-3 font-medium hover:bg-gray-50">
                        <Lightbulb size={16} className="mr-3" />
                        Consulting
                      </Button>
                    </Link>
                  )}

                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <Link href="/profile" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start text-gray-600 hover:text-gray-900 rounded-xl px-4 py-3 font-medium hover:bg-gray-50">
                        <User size={16} className="mr-3" />
                        {user.name}
                      </Button>
                    </Link>
                    <Button 
                      onClick={handleLogout}
                      variant="ghost"
                      className="w-full justify-start text-gray-600 hover:text-red-600 rounded-xl px-4 py-3 font-medium hover:bg-red-50"
                    >
                      <LogOut size={16} className="mr-3" />
                      Logout
                    </Button>
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <Link href="/auth/login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-center text-gray-600 hover:text-gray-900 rounded-xl px-6 py-3 font-medium hover:bg-gray-50">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth/register" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-xl px-6 py-3 font-medium shadow-lg">
                      <Sparkles size={16} className="mr-2" />
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
