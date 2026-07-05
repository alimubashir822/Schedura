'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Calendar, Activity, ArrowRight, Zap, CheckCircle } from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function DentalSolutions() {
  const highlights = [
    { title: "Optimize Chair Allocation", desc: "Sync room calendars with dental chair availability and doctor shifts." },
    { title: "Equipment Scheduling", desc: "Prevent scheduling blocks by automatically tracking x-rays, scaling gear, and drills." },
    { title: "Automated Recall Engine", desc: "Re-engage patients automatically for their 6-month hygiene appointments." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Hero Header */}
      <section className="py-16 text-center bg-muted/20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Specialized Dental SaaS</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-2">
            AI Scheduling for Dental Practices
          </h1>
          <p className="mt-4 text-muted-foreground text-lg sm:text-xl font-medium max-w-xl mx-auto">
            Maximize hygiene chair utilization, schedule expensive specialized equipment, and automate appointment confirmations.
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold">Unlocking Dental Chair Productivity</h2>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                Dental practices rely heavily on chair efficiency. A single cancelled root canal or crown prep can cost hundreds of dollars in lost hourly revenue. Schedura's AI auto-waitlist pipeline matches dental patients instantly to recover lost bookings.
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
              <h3 className="text-lg font-bold">Try Schedura Dental</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Experience dental chair and equipment allocation logic by entering our sandbox dashboard. Toggle between general and dental staff viewpoints.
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
