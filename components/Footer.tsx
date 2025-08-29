'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Briefcase } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function Footer() {
  const { user } = useAuth();
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-emerald-500/10 to-yellow-500/10 rounded-full -translate-x-32 -translate-y-32 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-yellow-500/10 to-emerald-500/10 rounded-full translate-x-40 translate-y-40 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-orange-500 rounded-2xl shadow-xl">
                <Briefcase size={28} className="text-white" />
              </div>
              <span className="text-2xl font-bold text-orange-400">
                JOWA
              </span>
            </div>
            <p className="text-gray-400 mb-8 max-w-md text-lg leading-relaxed">
              Connecting Zambia's top recruiters with skilled job seekers. Building careers, growing businesses, shaping the future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-xl text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300 group">
                <Facebook size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a href="#" className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-xl text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300 group">
                <Twitter size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a href="#" className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-xl text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300 group">
                <Instagram size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a href="#" className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-xl text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300 group">
                <Mail size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 bg-gradient-to-r from-emerald-400 to-yellow-400 bg-clip-text text-transparent">
              For Job Seekers
            </h3>
            <ul className="space-y-4">
              <li>
                <Link href="/jobs" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Browse Jobs
                </Link>
              </li>
              {user ? (
                <li>
                  <Link href="/dashboard" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                    My Profile
                  </Link>
                </li>
              ) : (
                <>
                  <li>
                    <Link href="/auth/login" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link href="/auth/register" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 bg-gradient-to-r from-emerald-400 to-yellow-400 bg-clip-text text-transparent">
              For Recruiters
            </h3>
            <ul className="space-y-4">
              {user ? (
                <>
                  <li>
                    <Link href="/post-job" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                      Post Jobs
                    </Link>
                  </li>
                  <li>
                    <Link href="/dashboard" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                      My Dashboard
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/consulting" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                      Consulting Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/demo" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                      View Demo
                    </Link>
                  </li>
                  <li>
                    <Link href="/auth/register" className="text-gray-400 hover:text-emerald-400 transition-all duration-300 hover:translate-x-1 inline-block">
                      Get Started
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 font-medium">
            © 2025 JOWA. All rights reserved.
          </p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            {/* Commented out until terms pages are created
            <Link href="/terms" className="text-gray-400 hover:text-emerald-400 font-medium transition-all duration-300 hover:translate-y-[-2px]">
              Terms of Service
            </Link>
            <Link href="/privacy" className="text-gray-400 hover:text-emerald-400 font-medium transition-all duration-300 hover:translate-y-[-2px]">
              Privacy Policy
            </Link>
            */}
            <Link href="/contact" className="text-gray-400 hover:text-emerald-400 font-medium transition-all duration-300 hover:translate-y-[-2px]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}