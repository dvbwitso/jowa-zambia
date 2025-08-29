'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getConsultingServicesByCompanyId, getRatingsByUserId, calculateUserRating } from '@/lib/data';
import { ConsultingService } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Plus, Building, Star, DollarSign, Eye, TrendingUp } from 'lucide-react';

export default function ConsultingDashboard() {
  const { user } = useAuth();
  const [services, setServices] = useState<ConsultingService[]>([]);
  const [userRating, setUserRating] = useState({ rating: 0, count: 0 });

  useEffect(() => {
    if (user) {
      const userServices = getConsultingServicesByCompanyId(user.id);
      setServices(userServices);
      
      const rating = calculateUserRating(user.id);
      setUserRating(rating);
    }
  }, [user]);

  const activeServices = services.filter(service => service.isActive).length;
  const totalRevenue = services.reduce((sum, service) => sum + service.pricing.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="mb-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
            Consulting Dashboard
          </h1>
          <p className="text-xl text-gray-600">Welcome back, {user?.name}! Manage your consulting services</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="group">
          <Card className="border border-gray-200 shadow-sm bg-white rounded-xl hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <Building className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Active Services</p>
                  <p className="text-2xl font-semibold text-gray-900">{activeServices}</p>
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
                    {userRating.rating > 0 ? `${userRating.rating.toFixed(1)}/5` : 'N/A'}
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
                  <Eye className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Total Services</p>
                  <p className="text-2xl font-semibold text-gray-900">{services.length}</p>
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
                  <TrendingUp className="h-6 w-6 text-emerald-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Potential Revenue</p>
                  <p className="text-lg font-semibold text-gray-900">ZMW {totalRevenue.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-12 text-center">
        <Link href="/consulting">
          <Button className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white font-semibold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-lg">
            <Plus className="mr-3 h-6 w-6" />
            Manage Services
          </Button>
        </Link>
      </div>

      {/* Services Overview */}
      <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden">
        <CardHeader className="pb-8 pt-10 px-10">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Your Services Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="px-10 pb-10">
          {services.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-r from-emerald-100 to-yellow-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Building className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No services added yet</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">Start growing your consulting business by adding your first service.</p>
              <Link href="/consulting">
                <Button className="bg-transparent border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  Add Your First Service
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {services.slice(0, 3).map((service) => (
                <div key={service.id} className="bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:border-emerald-200">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      <div className="flex items-center space-x-4 mb-3">
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-4 py-2 rounded-xl font-semibold">
                          {service.category}
                        </Badge>
                        <div className="flex items-center text-gray-600">
                          <DollarSign className="h-5 w-5 mr-2 text-yellow-600" />
                          <span className="font-semibold">ZMW {service.pricing.amount.toLocaleString()} / {service.pricing.type}</span>
                        </div>
                      </div>
                    </div>
                    <Badge 
                      variant={service.isActive ? "default" : "secondary"}
                      className={`px-4 py-2 rounded-xl font-semibold ${
                        service.isActive 
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {service.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <p className="text-gray-700 leading-relaxed line-clamp-2">{service.description}</p>
                </div>
              ))}
              
              {services.length > 3 && (
                <div className="text-center pt-8">
                  <Link href="/consulting">
                    <Button variant="outline" className="border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-xl px-8 py-3 font-semibold transition-all duration-300">
                      View All Services ({services.length})
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}