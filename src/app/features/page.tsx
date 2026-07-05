'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  TrendingUp, 
  Clock, 
  Users, 
  Workflow, 
  Layers, 
  AlertTriangle, 
  BarChart, 
  ShieldAlert,
  ArrowRight,
  Zap,
  Activity
} from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function Features() {
  const modules = [
    {
      icon: <Calendar className="h-6 w-6 text-primary" />,
      title: "Smart Appointment Calendar",
      desc: "Drag-and-drop scheduling grid detailing doctor, room, and equipment availability, complete with dynamic color coding."
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-indigo-500" />,
      title: "AI No-Show Prediction",
      desc: "Instant risk assessment percentage for every appointment with exact failure factor listings (distance, history, booking time)."
    },
    {
      icon: <Zap className="h-6 w-6 text-accent" />,
      title: "Smart Time Recommendation",
      desc: "Recommends optimized times based on patient history, clinician workload, and peak traffic patterns."
    },
    {
      icon: <Users className="h-6 w-6 text-sky-500" />,
      title: "Waitlist Intelligence",
      desc: "Auto-matches cancellations with nearby high-urgency patients, sending automated invitations to reduce gaps."
    },
    {
      icon: <Workflow className="h-6 w-6 text-violet-500" />,
      title: "AI Schedule Optimizer",
      desc: "Rearranges calendar slots with one click to minimize travel gaps, decrease wait times, and maximize clinician utility."
    },
    {
      icon: <Activity className="h-6 w-6 text-rose-500" />,
      title: "Patient Behavior Analytics",
      desc: "Learns preferred treatment days, arrival metrics, response channels, and rescheduling tendencies automatically."
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-amber-500" />,
      title: "Emergency Slot Management",
      desc: "Locks dynamic buffer windows for emergency walk-ins. Releases slots dynamically if unused by mid-day."
    },
    {
      icon: <Layers className="h-6 w-6 text-teal-500" />,
      title: "Multi-Location Optimization",
      desc: "Balances patient and practitioner distribution across regional clinics to minimize local demand spikes."
    },
    {
      icon: <BarChart className="h-6 w-6 text-emerald-500" />,
      title: "Revenue Optimization Metrics",
      desc: "Traces real-time billing loss estimates alongside calculated savings from successful auto-waitlist fills."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Hero Header */}
      <section className="py-16 text-center border-b border-border bg-muted/20 relative">
        <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full translate-y-24 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Schedura AI Platform Modules
          </h1>
          <p className="mt-4 text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto font-medium">
            Discover the 18 scheduling intelligence modules engineered to maximize clinical productivity, eliminate calendar friction, and enhance doctor-patient alignment.
          </p>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {modules.map((m, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-2xl bg-card border border-border flex flex-col justify-between hover:shadow-lg transition-all duration-200"
              >
                <div>
                  <div className="p-3 bg-muted rounded-xl inline-block mb-6">
                    {m.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{m.title}</h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Walkthrough Alert */}
      <section className="py-12 bg-primary/5 border-t border-b border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-xl font-bold">Interested in seeing a live simulation?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            You can load our sandbox environment which initializes virtual clinics with active appointments and allows running the schedule optimizer with a click.
          </p>
          <div className="mt-6">
            <Link 
              href="/dashboard" 
              className="inline-flex items-center text-sm font-bold text-primary hover:underline"
            >
              <span>Launch Sandbox Dashboard</span>
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
