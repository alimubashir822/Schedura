'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Calendar, Activity, ArrowRight, Zap, CheckCircle } from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function GeneralHealthcare() {
  const highlights = [
    { title: "Reduce Patient Gaps", desc: "Our optimizer groups slots to minimize idle doctor times." },
    { title: "Multi-Specialty Support", desc: "Easily segment schedules for family practice, orthopedics, and labs." },
    { title: "Smart Walk-In Buffers", desc: "Ensure emergency slots are dynamically reserved and released." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Hero Header */}
      <section className="py-16 text-center bg-muted/20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Specialized SaaS Solution</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            Schedura AI for General Practices
          </h1>
          <p className="mt-4 text-muted-foreground text-lg sm:text-xl font-medium max-w-xl mx-auto">
            Orchestrate doctor workloads, patient pathways, and check-in workflows seamlessly in family medicine and multi-specialty clinics.
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold">Optimizing Multi-Doctor Workloads</h2>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                General healthcare environments are fast-paced, with compounding daily queues. If one practitioner runs late, it creates a ripple effect. Schedura's AI workload engine predicts delays and shifts slots dynamically.
              </p>

              <div className="mt-8 space-y-4">
                {highlights.map((h, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{h.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{h.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border shadow-md space-y-4">
              <h3 className="text-lg font-bold">Try our Sandbox</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Launch our sandbox simulation dashboard to experience scheduling optimization, waitlist management, and no-show prediction flags.
              </p>
              <Link
                href="/dashboard"
                className="w-full text-center inline-flex items-center justify-center px-4 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/95 transition-all text-sm"
              >
                <span>Explore Sandbox</span>
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
