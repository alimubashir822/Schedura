'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Calendar, Activity, ArrowRight, Zap, CheckCircle } from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function HospitalSolutions() {
  const highlights = [
    { title: "Multi-Clinic Load Balancing", desc: "Suggest moving patient slots from over-capacity clinics to under-utilized neighboring facilities." },
    { title: "EHR Enterprise Sync", desc: "Native middleware for bidirectional sync with Epic, Cerner, and NextGen EHR databases." },
    { title: "SLA & Audit Readiness", desc: "Enterprise SLA support contracts, HIPAA BAAs, SOC 2 reports, and immutable audit trailing." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Hero Header */}
      <section className="py-16 text-center bg-muted/20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Enterprise Health Solutions</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            AI Operations for Hospitals & Health Groups
          </h1>
          <p className="mt-4 text-muted-foreground text-lg sm:text-xl font-medium max-w-xl mx-auto">
            Scale clinical scheduling intelligence across multi-location healthcare systems, medical groups, and hospital campuses.
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold">Scaling Healthcare Scheduling Logistics</h2>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                Hospital groups lose millions of dollars annually due to empty operating rooms and missed diagnostic imaging scans. Schedura AI coordinates multi-facility resources, doctor shifts, and equipment lists to maximize clinical capacity.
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
              <h3 className="text-lg font-bold">Enterprise Demo</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Connect with our systems architects to design an EHR sync model or review multi-location dashboard capacities in our sandbox.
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
