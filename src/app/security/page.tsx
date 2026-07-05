'use client';

import React from 'react';
import { ShieldCheck, Lock, Activity, Eye, FileText, KeyRound, ArrowRight } from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function Security() {
  const securityPillars = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-500" />,
      title: "HIPAA & PHI Compliance",
      desc: "All health data is isolated and handled according to HIPAA guidelines. We sign standard Business Associate Agreements (BAAs) for all client groups."
    },
    {
      icon: <Lock className="h-6 w-6 text-primary" />,
      title: "AES-256 Data Encryption",
      desc: "Patient Health Information (PHI) is encrypted at rest using AES-256 key rotations. Communications are protected by TLS 1.3 in-transit tunnels."
    },
    {
      icon: <Eye className="h-6 w-6 text-indigo-500" />,
      title: "Comprehensive Audit Logs",
      desc: "Our platform records immutable records of every login, schedule change, status update, and PHI review. Accessible via the Admin Dashboard."
    },
    {
      icon: <FileText className="h-6 w-6 text-accent" />,
      title: "HL7 & FHIR Integration Standards",
      desc: "Integrate with Epic, Cerner, Dentrix, or custom EHR systems securely. Our middleware filters queries to ensure zero unauthorized exposure."
    },
    {
      icon: <KeyRound className="h-6 w-6 text-sky-500" />,
      title: "Multi-Tenant Isolation",
      desc: "Logical and physical access limits separate tenant databases. Organizations can never view or overlap data boundaries, preserving tenant safety."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Header */}
      <section className="py-16 text-center bg-muted/20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Clinical-Grade Security Standards
          </h1>
          <p className="mt-4 text-muted-foreground text-lg sm:text-xl font-medium max-w-xl mx-auto">
            Schedura AI takes patient security seriously. We adhere to industry-best practices to protect PHI and guarantee platform reliability.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityPillars.map((pillar, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-2xl bg-card border border-border flex flex-col justify-between hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="p-3 bg-muted rounded-xl inline-block mb-6">
                    {pillar.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{pillar.title}</h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Statement banner */}
      <section className="py-12 bg-muted/30 border-t border-b border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-xl font-bold">Request our SOC 2 Type II Report</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Our latest security assessments and penetration testing documentation are available upon request for enterprise risk compliance departments.
          </p>
          <div className="mt-6">
            <a 
              href="mailto:security@schedura.ai" 
              className="inline-flex items-center text-sm font-bold text-primary hover:underline"
            >
              <span>Contact Security Team</span>
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
