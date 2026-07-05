'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, XCircle, ShieldCheck, Sparkles, Activity } from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: 'Starter',
      desc: 'Ideal for single clinical practices starting with AI assistance.',
      price: billingPeriod === 'monthly' ? 299 : 249,
      features: [
        '1 Clinic Location',
        'Smart Calendar Grid',
        'SMS & Email Notifications',
        'Basic No-Show Risk Flags',
        'Up to 5 Doctors',
        'EHR Standard Sync'
      ],
      notIncluded: [
        'AI Schedule Optimizer',
        'Automated Waitlist Fills',
        'WhatsApp & Voice reminders',
        'Multi-Clinic load balancing',
        'EHR Custom API support'
      ]
    },
    {
      name: 'Growth',
      desc: 'Best for active clinics looking to eliminate no-show losses.',
      price: billingPeriod === 'monthly' ? 599 : 499,
      popular: true,
      features: [
        'Up to 3 Clinic Locations',
        'Smart Calendar Grid',
        'AI Schedule Optimizer (One-Click)',
        'Automated Waitlist Fills',
        'SMS, Email & WhatsApp reminders',
        'AI No-Show Factor Insights',
        'Up to 15 Doctors',
        'Advanced Analytics Dashboard'
      ],
      notIncluded: [
        'Multi-Clinic load balancing',
        'EHR Custom API support',
        'Dedicated SLA Support'
      ]
    },
    {
      name: 'Enterprise',
      desc: 'For multi-location groups and hospitals needing custom integrations.',
      price: billingPeriod === 'monthly' ? 1199 : 999,
      features: [
        'Unlimited Locations',
        'Smart Calendar Grid',
        'AI Schedule Optimizer (One-Click)',
        'Automated Waitlist Fills',
        'All Channels (including AI Voice Calls)',
        'Multi-Clinic load balancing',
        'EHR Custom API Support',
        'Unlimited Doctors & Users',
        'Custom Predictive ML Weights',
        'Dedicated SLA & Success Manager'
      ],
      notIncluded: []
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Header */}
      <section className="py-16 text-center bg-muted/20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Predictable Plans for Clinical Growth
          </h1>
          <p className="mt-4 text-muted-foreground text-lg sm:text-xl font-medium max-w-xl mx-auto">
            Choose the operational intelligence plan that best fits your practice structure. Recover thousands in lost slots.
          </p>

          {/* Toggle */}
          <div className="mt-8 flex justify-center">
            <div className="bg-muted p-1 rounded-xl flex items-center border border-border">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  billingPeriod === 'monthly'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Monthly billing
              </button>
              <button
                onClick={() => setBillingPeriod('annual')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center space-x-1 ${
                  billingPeriod === 'annual'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>Annual billing</span>
                <span className="text-2xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-black">Save 20%</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-2xl bg-card border flex flex-col justify-between relative transition-all duration-200 ${
                  plan.popular 
                    ? 'border-primary shadow-xl md:-translate-y-2' 
                    : 'border-border'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-primary text-primary-foreground text-2xs font-extrabold rounded-full uppercase tracking-wider flex items-center space-x-1">
                    <Sparkles className="h-3 w-3" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{plan.desc}</p>
                  
                  <div className="mt-6 flex items-baseline">
                    <span className="text-4xl font-extrabold">${plan.price}</span>
                    <span className="text-sm text-muted-foreground ml-1.5">/ month</span>
                  </div>
                  {billingPeriod === 'annual' && (
                    <p className="text-2xs text-primary font-bold mt-1">Billed annually (${plan.price * 12}/yr)</p>
                  )}

                  {/* Features */}
                  <div className="mt-8 border-t border-border pt-6 space-y-3">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Included Features</p>
                    {plan.features.map((f, fidx) => (
                      <div key={fidx} className="flex items-start space-x-2 text-sm">
                        <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{f}</span>
                      </div>
                    ))}
                    {plan.notIncluded.map((fn, fnidx) => (
                      <div key={fnidx} className="flex items-start space-x-2 text-sm text-muted-foreground/60">
                        <XCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                        <span className="line-through">{fn}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="/book-demo"
                    className={`w-full text-center block px-4 py-3 rounded-xl text-sm font-semibold transition-all shadow-sm ${
                      plan.popular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/95'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    Start 14-Day Free Trial
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIPAA reminder */}
      <section className="pb-16 text-center max-w-md mx-auto px-4">
        <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <span>All packages include BAA Agreements & HIPAA compliance audits.</span>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
