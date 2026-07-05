'use client';

import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Sparkles, CheckCircle2, User, Building, Mail } from 'lucide-react';
import MarketingNav from '@/components/shared/MarketingNav';
import MarketingFooter from '@/components/shared/MarketingFooter';

export default function BookDemo() {
  const [selectedDay, setSelectedDay] = useState<string>('Tuesday');
  const [selectedTime, setSelectedTime] = useState<string>('9:30 AM');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [clinic, setClinic] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  const slots = [
    { time: '9:30 AM', recommend: true, reason: 'Lowest clinic traffic, highest staff capacity.' },
    { time: '11:00 AM', recommend: false, reason: 'Moderate clinician workload.' },
    { time: '1:30 PM', recommend: true, reason: 'Patient attendance rates peak during early afternoons.' },
    { time: '3:30 PM', recommend: false, reason: 'Slightly higher delay probability due to compounding daily queues.' }
  ];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNav />

      <section className="py-12 bg-muted/20 border-b border-border text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Schedule a Platform Deep Dive
          </h1>
          <p className="mt-3 text-muted-foreground text-sm sm:text-base font-medium max-w-xl mx-auto">
            Experience our scheduling intelligence engine first hand by scheduling a live walk-through slot below.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-card border border-border shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative overflow-hidden">
            
            {submitted ? (
              <div className="md:col-span-12 py-16 text-center space-y-4">
                <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full inline-block">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h2 className="text-2xl font-black">Demo Confirmed!</h2>
                <p className="text-muted-foreground text-sm max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-foreground">{name}</span>. We've locked in your demo for <span className="font-semibold text-foreground">{selectedDay} at {selectedTime}</span>. A calendar invite with a Zoom link has been sent to <span className="font-semibold text-foreground">{email}</span>.
                </p>
              </div>
            ) : (
              <>
                {/* Left pane: selector */}
                <div className="md:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-lg font-bold flex items-center">
                      <CalendarIcon className="mr-2 h-5 w-5 text-primary" />
                      <span>1. Select a Day</span>
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {days.map(d => (
                        <button
                          key={d}
                          onClick={() => setSelectedDay(d)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            selectedDay === d 
                              ? 'bg-primary border-primary text-primary-foreground shadow-md' 
                              : 'bg-background border-border text-foreground hover:bg-muted'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold flex items-center">
                      <Clock className="mr-2 h-5 w-5 text-primary" />
                      <span>2. Select a Slot (AI Recommendation Active)</span>
                    </h3>
                    
                    <div className="mt-3 space-y-3">
                      {slots.map(s => (
                        <button
                          key={s.time}
                          type="button"
                          onClick={() => setSelectedTime(s.time)}
                          className={`w-full p-4 rounded-xl border text-left flex flex-col sm:flex-row sm:items-center sm:justify-between transition-all cursor-pointer ${
                            selectedTime === s.time
                              ? 'border-primary bg-primary/5 ring-1 ring-primary'
                              : 'border-border bg-background hover:bg-muted/30'
                          }`}
                        >
                          <div>
                            <span className="text-sm font-extrabold text-foreground">{s.time}</span>
                            <p className="text-xs text-muted-foreground mt-0.5">{s.reason}</p>
                          </div>

                          {s.recommend && (
                            <div className="mt-2 sm:mt-0 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-2xs font-extrabold rounded-full flex items-center space-x-1 self-start sm:self-center">
                              <Sparkles className="h-3 w-3" />
                              <span>AI Recommended Slot</span>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right pane: Form */}
                <div className="md:col-span-5 p-6 rounded-xl bg-muted/30 border border-border space-y-4">
                  <h3 className="text-base font-bold">3. Contact Details</h3>
                  
                  <form onSubmit={handleBook} className="space-y-4">
                    <div>
                      <label className="block text-2xs font-bold text-muted-foreground uppercase mb-1">Your Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={e => setName(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                          placeholder="Dr. Alexander Flemming"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-2xs font-bold text-muted-foreground uppercase mb-1">Clinic Name</label>
                      <div className="relative">
                        <Building className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                          type="text"
                          required
                          value={clinic}
                          onChange={e => setClinic(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                          placeholder="Royal Medical Center"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-2xs font-bold text-muted-foreground uppercase mb-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                          placeholder="alexander@royalmed.org"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/95 transition-all shadow-md flex items-center justify-center cursor-pointer"
                    >
                      <span>Lock In Demo Slot</span>
                    </button>
                  </form>
                </div>
              </>
            )}

          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
