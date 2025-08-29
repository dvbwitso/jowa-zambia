'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowRight, 
  Sparkles, 
  Globe, 
  Users, 
  Target, 
  Zap,
  CheckCircle,
  Star,
  TrendingUp
} from 'lucide-react';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const trustedBy = [
    "TechZambia", "Zambian Airways", "Copper Corp", "Lusaka Bank", "Mining Solutions"
  ];

  const metrics = [
    { value: "99%", label: "Success Rate", icon: <Target className="w-5 h-5" /> },
    { value: "48h", label: "Avg. Match Time", icon: <Zap className="w-5 h-5" /> },
    { value: "2.5k+", label: "Active Professionals", icon: <Users className="w-5 h-5" /> },
    { value: "4.9/5", label: "Platform Rating", icon: <Star className="w-5 h-5" /> }
  ];

  const features = [
    {
      title: "Instant Talent Discovery",
      description: "AI-powered matching connects you with pre-vetted Zambian professionals in minutes, not days.",
      highlight: "3x Faster"
    },
    {
      title: "Transparent Pricing",
      description: "Fixed ZMW rates, no hidden fees. Pay only when you're completely satisfied with the results.",
      highlight: "No Surprises"
    },
    {
      title: "Local Expertise",
      description: "Every professional understands Zambian business culture, regulations, and market dynamics.",
      highlight: "100% Local"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Spacer */}
      <div className="h-16"></div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-yellow-100/30 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-32">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            
            {/* Badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2 text-emerald-700 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Zambia's #1 Professional Platform
              </div>
            </div>

            {/* Main Headline */}
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6">
                Where Talent
                <span className="block bg-gradient-to-r from-emerald-600 to-yellow-500 bg-clip-text text-transparent">
                  Meets Opportunity
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-12 leading-relaxed">
                Connect with Zambia's finest professionals. <br />
                <span className="font-semibold">Built by Zambians, for Zambians.</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <Link href="/auth/register">
                  <Button 
                    size="lg" 
                    className="group bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Start Your Journey
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-8 py-4 text-lg rounded-xl transition-all duration-300"
                  >
                    Browse Jobs
                  </Button>
                </Link>
              </div>

              {/* Trusted By */}
              <div className="text-center">
                <p className="text-sm font-medium text-gray-500 mb-4">TRUSTED BY LEADING COMPANIES</p>
                <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                  {trustedBy.map((company, index) => (
                    <div key={index} className="text-gray-600 font-medium text-sm">
                      {company}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm mb-4 group-hover:shadow-md transition-shadow">
                  <div className="text-emerald-600">
                    {metric.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</div>
                <div className="text-gray-600 text-sm">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose JOWA?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've reimagined professional networking for the Zambian market
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="group">
                <Card className="border-0 shadow-none hover:shadow-xl transition-all duration-500 h-full bg-gradient-to-br from-white to-gray-50 group-hover:from-gray-50 group-hover:to-white">
                  <CardContent className="p-8">
                    <div className="inline-flex items-center bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-6">
                      {feature.highlight}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-r from-gray-900 via-gray-800 to-emerald-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 rounded-full px-4 py-2 text-emerald-300 text-sm font-medium mb-8">
            <TrendingUp className="w-4 h-4" />
            Join 2,500+ Professionals Already Connected
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            Whether you're hiring top talent or showcasing your skills, 
            JOWA is your gateway to Zambia's professional ecosystem.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button 
                size="lg" 
                className="bg-transparent border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white px-10 py-4 text-lg rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started Free
              </Button>
            </Link>
            <Link href="/jobs">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-10 py-4 text-lg rounded-xl backdrop-blur-sm transition-all duration-300"
              >
                Browse Opportunities
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}