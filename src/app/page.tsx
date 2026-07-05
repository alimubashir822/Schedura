'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  TrendingUp, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  ShieldCheck, 
  ArrowRight, 
  Users, 
  Clock, 
  DollarSign,
  Workflow
} from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24 border-b border-border">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold mb-6 animate-pulse-subtle">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Next-Generation Healthcare SaaS</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            AI Scheduling Intelligence <br />
            <span className="bg-gradient-to-r from-primary via-indigo-500 to-accent bg-clip-text text-transparent">
              For Modern Healthcare
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Stop losing thousands of dollars to missed appointments. Schedura AI predicts patient no-shows, auto-fills cancellations, balances doctor workloads, and optimizes clinic schedules.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book-demo"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/95 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 duration-150 text-base"
            >
              <span>Book Priority Demo</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-card border border-border text-foreground font-semibold hover:bg-muted transition-all hover:-translate-y-0.5 active:translate-y-0 duration-150 text-base"
            >
              <span>Launch Sandbox Demo</span>
            </Link>
          </div>

          {/* Value Stats Grid */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
              <div className="p-3 bg-red-500/10 text-red-500 rounded-xl">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-extrabold">-64%</p>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">No-show Rate</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
              <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                <DollarSign className="h-6 w-6" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-extrabold">$18,500+</p>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Avg. Recovered Revenue/Mo</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
              <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-extrabold">+87%</p>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Clinic Utilization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Core Breakdown */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-primary uppercase tracking-widest">Platform Core Modules</h2>
            <p className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Smarter scheduling than legacy software
            </p>
            <p className="mt-4 text-muted-foreground font-medium">
              We replace basic calendars with predictive AI models that optimize clinic efficiency in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: AI No-Show Predictions */}
            <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1 duration-200">
              <div className="bg-primary/10 text-primary p-3 rounded-xl inline-block mb-6">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">AI No-Show Predictions</h3>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                Calculates risk scores for every appointment based on historical behavior, traffic conditions, travel distance, and booking dates, allowing preemptive contact.
              </p>
            </div>

            {/* Card 2: Interactive Smart Calendar */}
            <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1 duration-200">
              <div className="bg-accent/10 text-accent p-3 rounded-xl inline-block mb-6">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Smart Calendar & Optimizer</h3>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                One-click schedule optimizer shifts slots to eliminate unproductive gaps, reduce clinician overtime, and automatically book waiting list patients.
              </p>
            </div>

            {/* Card 3: Auto-waitlist Matching */}
            <div className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1 duration-200">
              <div className="bg-indigo-500/10 text-indigo-500 p-3 rounded-xl inline-block mb-6">
                <Workflow className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Automation Reminders</h3>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                Tailors reminders to patients' preferred channels (SMS, WhatsApp, Email, or Voice calls) to maximize confirmation rates without draining staff resources.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contrast Section */}
      <section className="py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-xs font-bold text-primary uppercase tracking-widest">Schedura AI vs. Legacy Software</h2>
              <h3 className="mt-3 text-3xl font-extrabold tracking-tight">
                Designed to make scheduling a profit center
              </h3>
              <p className="mt-4 text-muted-foreground font-medium">
                Traditional booking systems sit passively waiting for patients to show up. Schedura AI proactively analyzes, predicts, and resolves issues before they affect your clinic's bottom line.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">Real-time patient no-show risk calculations.</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">Smart scheduling recommendation to fit doctor workload.</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">Instant waitlist matching when cancellations happen.</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">Auto-pilot workflows with SMS, WhatsApp & Phone reminders.</span>
                </div>
              </div>
            </div>

            {/* Visual Dashboard Teaser Card */}
            <div className="p-6 rounded-2xl bg-card border border-border shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 bg-primary/10 rounded-full blur-3xl" />
              
              {/* Fake Dashboard Header */}
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-semibold text-muted-foreground">Reception Copilot Mode</span>
              </div>

              {/* Fake Alert Card */}
              <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-red-500">John Smith</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Cardiology Consultation • 9:30 AM</p>
                  </div>
                  <div className="px-2.5 py-1 rounded bg-red-500 text-white font-black text-xs leading-none">
                    92% No-Show Risk
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <span className="text-2xs bg-card px-2 py-1 rounded border border-border text-muted-foreground">Missed last appt</span>
                  <span className="text-2xs bg-card px-2 py-1 rounded border border-border text-muted-foreground">28 miles distance</span>
                </div>
                <div className="mt-4 pt-3 border-t border-border flex justify-between items-center text-xs">
                  <span className="font-semibold text-foreground">Recommendation: Contact patient</span>
                  <Link href="/dashboard" className="text-primary hover:underline font-bold flex items-center">
                    <span>Call Patient</span>
                    <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Fake Waitlist Match */}
              <div className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-emerald-500">Sarah Connor</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Critical waitlist • Toothache</p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-500">Auto-match found</span>
                </div>
                <div className="mt-4 pt-3 border-t border-border flex justify-between items-center text-xs">
                  <span className="text-muted-foreground">Fill cancelled 10:00 AM slot?</span>
                  <Link href="/dashboard" className="text-emerald-500 hover:underline font-bold">
                    Assign Slot
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to increase your clinic's revenue?
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Book an operational overview with our health SaaS experts. We will audit your current no-show leak for free.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link
              href="/book-demo"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/95 transition-all shadow-md shadow-primary/10"
            >
              Book Free Audit
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-card border border-border text-foreground font-semibold hover:bg-muted transition-all"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
