'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send } from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', clinicName: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', clinicName: '', message: '' });
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      {/* Header */}
      <section className="py-16 text-center bg-muted/20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Connect With Schedura AI
          </h1>
          <p className="mt-4 text-muted-foreground text-lg sm:text-xl font-medium max-w-xl mx-auto">
            Ready to integrate scheduling intelligence or have questions? Get in touch with our team of specialists.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Info details */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold">Sales & Operations</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                  Learn how Schedura AI can streamline your check-ins, auto-fill cancellations, and save clinician workload hours.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="p-2.5 bg-primary/10 text-primary rounded-lg">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-xs text-muted-foreground uppercase">Email</p>
                    <p className="text-foreground">sales@schedura.ai</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <div className="p-2.5 bg-primary/10 text-primary rounded-lg">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-xs text-muted-foreground uppercase">Phone</p>
                    <p className="text-foreground">+1 (800) 555-AI-SCHED</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <div className="p-2.5 bg-primary/10 text-primary rounded-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-xs text-muted-foreground uppercase">Office Headquarters</p>
                    <p className="text-foreground">100 Medical Plaza, Suite 400, Metropolis, NY</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form panel */}
            <div className="p-8 rounded-2xl bg-card border border-border">
              <h3 className="text-lg font-bold mb-6">Send an Inquiry</h3>
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-full inline-block">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <h4 className="font-bold text-foreground">Message Submitted!</h4>
                  <p className="text-xs text-muted-foreground">Our clinic onboarding team will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase mb-1">Clinical Email</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm transition-colors"
                      placeholder="jane.doe@clinic.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase mb-1">Practice / Clinic Name</label>
                    <input 
                      type="text" 
                      value={formData.clinicName}
                      onChange={e => setFormData({ ...formData, clinicName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm transition-colors"
                      placeholder="Downtown Health Inc."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground uppercase mb-1">Message</label>
                    <textarea 
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm transition-colors resize-none"
                      placeholder="How can Schedura help you?"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/95 transition-all shadow-md cursor-pointer"
                  >
                    <Send className="mr-1.5 h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
