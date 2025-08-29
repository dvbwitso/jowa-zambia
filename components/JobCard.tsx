import React from 'react';
import Link from 'next/link';
import { Job } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, DollarSign, Clock, Building, ArrowRight } from 'lucide-react';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const formatSalary = (min: number, max: number) => {
    if (min === max) {
      return `ZMW ${min.toLocaleString()}`;
    }
    return `ZMW ${min.toLocaleString()} - ${max.toLocaleString()}`;
  };

  const timeAgo = (date: string) => {
    const now = new Date();
    const posted = new Date(date);
    const diffInHours = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <Link href={`/jobs/${job.id}`} className="group block">
      <Card className="border-0 shadow-md hover:shadow-xl transition-all duration-300 group-hover:border-emerald-200 bg-white rounded-2xl overflow-hidden">
        <CardContent className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors duration-300 line-clamp-2">
                  {job.title}
                </h3>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all duration-300 ml-4 flex-shrink-0" />
              </div>
              
              <div className="flex items-center text-gray-600 mb-4">
                <Building size={18} className="mr-3 text-gray-400" />
                <span className="font-semibold text-lg">{job.company}</span>
              </div>

              <p className="text-gray-600 line-clamp-2 mb-6 leading-relaxed">
                {job.description}
              </p>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg">
                  <DollarSign size={16} className="mr-2" />
                  <span className="font-semibold">{formatSalary(job.salary.min, job.salary.max)}</span>
                </div>
                
                <div className="flex items-center text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                  <MapPin size={16} className="mr-2" />
                  <span>{job.location}, {job.province}</span>
                </div>
                
                <div className="flex items-center text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                  <Clock size={16} className="mr-2" />
                  <span>{timeAgo(job.postedAt)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-0">
                    {job.industry}
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 border-0">
                    {job.career}
                  </Badge>
                  <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200 border-0">
                    {job.type}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
