'use client';

import React, { useState, useEffect } from 'react';
import { getAllJobs } from '@/lib/data';
import { Job } from '@/types';
import JobCard from '@/components/JobCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, MapPin, Briefcase, TrendingUp } from 'lucide-react';

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [salaryFilter, setSalaryFilter] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const allJobs = getAllJobs().filter(job => job.isActive);
    setJobs(allJobs);
    setFilteredJobs(allJobs);
  }, []);

  useEffect(() => {
    let filtered = jobs.filter(job => {
      const matchesSearch = searchTerm === '' || 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesLocation = locationFilter === '' || locationFilter === 'all' || job.location === locationFilter;
      const matchesIndustry = industryFilter === '' || industryFilter === 'all' || job.industry === industryFilter;
      const matchesProvince = provinceFilter === '' || provinceFilter === 'all' || job.province === provinceFilter;
      
      let matchesSalary = true;
      if (salaryFilter && salaryFilter !== 'all') {
        const [min, max] = salaryFilter.split('-').map(Number);
        if (max) {
          matchesSalary = job.salary.max >= min && job.salary.min <= max;
        } else {
          matchesSalary = job.salary.min >= min;
        }
      }

      return matchesSearch && matchesLocation && matchesIndustry && matchesSalary && matchesProvince;
    });

    setFilteredJobs(filtered);
  }, [jobs, searchTerm, locationFilter, industryFilter, salaryFilter, provinceFilter]);

  const uniqueLocations = Array.from(new Set(jobs.map(job => job.location)));
  const uniqueIndustries = Array.from(new Set(jobs.map(job => job.industry)));
  const uniqueProvinces = Array.from(new Set(jobs.map(job => job.province)));

  const clearFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setIndustryFilter('');
    setSalaryFilter('');
    setProvinceFilter('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50/20 pointer-events-none"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-yellow-100/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative">
        {/* Navigation Spacer */}
        <div className="h-16"></div>

        {/* Header Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              
              {/* Badge */}
              <div className="flex justify-center mb-8">
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2 text-emerald-700 text-sm font-medium">
                  <TrendingUp className="w-4 h-4" />
                  {filteredJobs.length} opportunities available
                </div>
              </div>

              {/* Main Headline */}
              <div className="text-center max-w-4xl mx-auto mb-12">
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
                  Discover Your
                  <span className="block bg-gradient-to-r from-emerald-600 to-yellow-500 bg-clip-text text-transparent">
                    Dream Career
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed">
                  Connect with Zambia's top employers and find opportunities that match your passion and skills.
                </p>
              </div>

              {/* Search Section */}
              <div className="max-w-4xl mx-auto">
                {/* Search Bar */}
                <div className="relative mb-8">
                  <Search className="absolute left-6 top-6 h-6 w-6 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search for your dream job, company, or keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-16 pr-6 py-6 w-full text-lg rounded-2xl border-2 border-gray-200 focus:border-emerald-500 shadow-lg hover:shadow-xl transition-all duration-300"
                  />
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                  <Select value={locationFilter} onValueChange={setLocationFilter}>
                    <SelectTrigger className="rounded-xl border-2 border-gray-200 py-3">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                        <SelectValue placeholder="Location" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      {uniqueLocations.map(location => (
                        <SelectItem key={location} value={location}>{location}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={provinceFilter} onValueChange={setProvinceFilter}>
                    <SelectTrigger className="rounded-xl border-2 border-gray-200 py-3">
                      <SelectValue placeholder="Province" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Provinces</SelectItem>
                      {uniqueProvinces.map(province => (
                        <SelectItem key={province} value={province}>{province}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={industryFilter} onValueChange={setIndustryFilter}>
                    <SelectTrigger className="rounded-xl border-2 border-gray-200 py-3">
                      <div className="flex items-center">
                        <Briefcase className="h-4 w-4 mr-2 text-gray-400" />
                        <SelectValue placeholder="Industry" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Industries</SelectItem>
                      {uniqueIndustries.map(industry => (
                        <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={salaryFilter} onValueChange={setSalaryFilter}>
                    <SelectTrigger className="rounded-xl border-2 border-gray-200 py-3">
                      <SelectValue placeholder="Salary Range (ZMW)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Salary</SelectItem>
                      <SelectItem value="0-5000">ZMW 0 - 5,000</SelectItem>
                      <SelectItem value="5000-10000">ZMW 5,000 - 10,000</SelectItem>
                      <SelectItem value="10000-20000">ZMW 10,000 - 20,000</SelectItem>
                      <SelectItem value="20000-50000">ZMW 20,000 - 50,000</SelectItem>
                      <SelectItem value="50000">ZMW 50,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Clear Filters */}
                {(searchTerm || locationFilter || industryFilter || salaryFilter || provinceFilter) && (
                  <div className="text-center mb-8">
                    <Button 
                      variant="outline" 
                      onClick={clearFilters}
                      className="rounded-xl border-2 border-gray-200 hover:border-gray-300"
                    >
                      <Filter className="mr-2 h-4 w-4" />
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {filteredJobs.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">No jobs found</h3>
                <p className="text-gray-600 mb-8">Try adjusting your search criteria or clearing the filters.</p>
                <Button onClick={clearFilters} className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all duration-300 rounded-xl px-6 py-2">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-6">
                {filteredJobs.map((job) => (
                  <div key={job.id} className="transform hover:scale-[1.02] transition-all duration-300">
                    <JobCard job={job} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
