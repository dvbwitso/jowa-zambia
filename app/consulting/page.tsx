'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { getConsultingServicesByCompanyId, saveConsultingService } from '@/lib/data';
import { ConsultingService } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Eye, Building, DollarSign, Sparkles, TrendingUp } from 'lucide-react';

export default function ConsultingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [services, setServices] = useState<ConsultingService[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState<ConsultingService | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    pricingType: 'project' as 'hourly' | 'project' | 'monthly',
    amount: '',
    skills: '',
    portfolio: ''
  });

  useEffect(() => {
    if (!user || user.role !== 'consulting') {
      router.push('/auth/login');
      return;
    }
    
    const userServices = getConsultingServicesByCompanyId(user.id);
    setServices(userServices);
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const service: ConsultingService = {
      id: editingService?.id || Date.now().toString(),
      companyId: user.id,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      pricing: {
        type: formData.pricingType,
        amount: parseInt(formData.amount),
        currency: 'ZMW'
      },
      skills: formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill),
      portfolio: formData.portfolio.split('\n').filter(item => item.trim()),
      isActive: true,
      createdAt: editingService?.createdAt || new Date().toISOString()
    };

    saveConsultingService(service);
    
    if (editingService) {
      setServices(services.map(s => s.id === service.id ? service : s));
    } else {
      setServices([...services, service]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      pricingType: 'project',
      amount: '',
      skills: '',
      portfolio: ''
    });
    setShowForm(false);
    setEditingService(null);
  };

  const editService = (service: ConsultingService) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      description: service.description,
      category: service.category,
      pricingType: service.pricing.type,
      amount: service.pricing.amount.toString(),
      skills: service.skills.join(', '),
      portfolio: service.portfolio.join('\n')
    });
    setShowForm(true);
  };

  if (!user || user.role !== 'consulting') {
    return null;
  }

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
            {/* Badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2 text-emerald-700 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Your Consulting Dashboard
              </div>
            </div>

            {/* Main Headline */}
            <div className="text-center max-w-4xl mx-auto mb-12">
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6">
                Manage Your
                <span className="block bg-gradient-to-r from-emerald-600 to-yellow-500 bg-clip-text text-transparent">
                  Consulting Services
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Showcase your expertise and connect with clients who need your skills.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-gradient-to-br from-white to-emerald-50/30">
                <CardContent className="p-8">
                  <div className="flex items-center">
                    <div className="p-4 bg-emerald-100 rounded-xl">
                      <Building className="h-8 w-8 text-emerald-600" />
                    </div>
                    <div className="ml-6">
                      <p className="text-sm font-medium text-gray-600 mb-1">Active Services</p>
                      <p className="text-3xl font-bold text-gray-900">{services.filter(s => s.isActive).length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-gradient-to-br from-white to-blue-50/30">
                <CardContent className="p-8">
                  <div className="flex items-center">
                    <div className="p-4 bg-blue-100 rounded-xl">
                      <Eye className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="ml-6">
                      <p className="text-sm font-medium text-gray-600 mb-1">Total Services</p>
                      <p className="text-3xl font-bold text-gray-900">{services.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-gradient-to-br from-white to-yellow-50/30">
                <CardContent className="p-8">
                  <div className="flex items-center">
                    <div className="p-4 bg-yellow-100 rounded-xl">
                      <DollarSign className="h-8 w-8 text-yellow-600" />
                    </div>
                    <div className="ml-6">
                      <p className="text-sm font-medium text-gray-600 mb-1">Avg. Project Value</p>
                      <p className="text-3xl font-bold text-gray-900">ZMW 45K</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Add Service Button */}
            <div className="text-center mb-12">
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Plus className="mr-2 h-5 w-5" />
                Add New Service
              </Button>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Service Form */}
            {showForm && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>{editingService ? 'Edit Service' : 'Add New Service'}</CardTitle>
                </CardHeader>
                <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Service Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none" disabled hidden>Select category</SelectItem>
                        <SelectItem value="Technology">Technology</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="Legal">Legal</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Consulting">Business Consulting</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pricingType">Pricing Type</Label>
                    <Select value={formData.pricingType} onValueChange={(value: any) => setFormData({...formData, pricingType: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly Rate</SelectItem>
                        <SelectItem value="project">Project Based</SelectItem>
                        <SelectItem value="monthly">Monthly Retainer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="amount">Amount (ZMW)</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="skills">Skills (comma separated)</Label>
                  <Input
                    id="skills"
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                    placeholder="React, Node.js, MongoDB, AWS"
                  />
                </div>

                <div>
                  <Label htmlFor="portfolio">Portfolio Items (one per line)</Label>
                  <Textarea
                    id="portfolio"
                    value={formData.portfolio}
                    onChange={(e) => setFormData({...formData, portfolio: e.target.value})}
                    rows={3}
                    placeholder="E-commerce platform for local retailer&#10;Banking app with mobile payments&#10;Government portal redesign"
                  />
                </div>

                <div className="flex space-x-2">
                  <Button type="submit" className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all duration-300 rounded-xl px-6 py-2">
                    {editingService ? 'Update Service' : 'Add Service'}
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm} className="border-gray-400 text-gray-600 hover:bg-gray-400 hover:text-white transition-all duration-300 rounded-xl px-6 py-2">
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Services List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Services</CardTitle>
          </CardHeader>
          <CardContent>
            {services.length === 0 ? (
              <div className="text-center py-8">
                <Building className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-500 mb-4">You haven't added any services yet.</p>
                <Button onClick={() => setShowForm(true)}>Add Your First Service</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                          <Badge>{service.category}</Badge>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            ZMW {service.pricing.amount.toLocaleString()} / {service.pricing.type}
                          </div>
                        </div>
                      </div>
                      <Badge variant={service.isActive ? "default" : "secondary"}>
                        {service.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">{service.description}</p>
                    
                    {service.skills.length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {service.skills.map((skill, index) => (
                            <Badge key={index} variant="outline">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-500">
                        Created {new Date(service.createdAt).toLocaleDateString()}
                      </p>
                      <div className="space-x-2">
                        <Button variant="outline" size="sm" onClick={() => editService(service)}>
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
          </div>
        </section>
      </div>
    </div>
  );
}