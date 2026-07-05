'use client';

import React, { useState } from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  PhoneCall, 
  Send, 
  MessageSquare, 
  Sparkles, 
  Check, 
  X, 
  AlertTriangle, 
  ArrowRight, 
  Clock, 
  HelpCircle,
  Activity,
  Bot
} from 'lucide-react';

export default function ReceptionDashboard() {
  const { 
    appointments, 
    activeClinic, 
    updateAppointmentStatus, 
    waitlist, 
    assignWaitlistToSlot 
  } = useSchedura();

  const [copilotQuery, setCopilotQuery] = useState('');
  const [copilotResponse, setCopilotResponse] = useState<string | null>(null);
  const [copiedApptId, setCopiedApptId] = useState<string | null>(null);

  // Filter clinic appointments for today/upcoming
  const upcomingAppts = appointments.filter(
    a => a.clinicId === activeClinic.id && a.status !== 'CANCELLED' && a.status !== 'COMPLETED'
  );

  // High no-show risk patients (> 70%)
  const highRiskAppts = upcomingAppts.filter(a => a.noShowProbability > 70);

  // Pending confirmations
  const pendingConfirmations = upcomingAppts.filter(a => a.status === 'PENDING');

  const handleCopilotAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!copilotQuery) return;
    
    const query = copilotQuery.toLowerCase();
    
    if (query.includes('who should i call') || query.includes('who to call') || query.includes('risk')) {
      const names = highRiskAppts.map(a => `${a.patientName} (${a.noShowProbability}% risk)`).join(', ');
      setCopilotResponse(`You should prioritize calling patients with a no-show risk greater than 70%. Today, this includes: ${names || 'None. All upcoming bookings are flagged safe!'}.`);
    } else if (query.includes('waitlist') || query.includes('cancel')) {
      setCopilotResponse(`There are currently ${waitlist.length} patients on the waitlist. Sarah Connor (Critical) and Jane Austin (High) are available. If an appointment is cancelled, click 'Match Auto-Slot' in the calendar to fill it instantly.`);
    } else {
      setCopilotResponse("I can help you audit daily schedules. Try asking: 'Who should I call today?' or 'How is the waitlist status?'");
    }
  };

  const simulateCall = (apptId: string, name: string) => {
    alert(`Simulating outbound VoIP call to ${name}... Connection established. Script generated:\n\n"Hi ${name.split(' ')[0]}, this is Schedura Clinic confirming your slot tomorrow at 9:30 AM. Will you be attending?"`);
    updateAppointmentStatus(apptId, 'CONFIRMED');
  };

  const simulateText = (apptId: string, name: string, channel: string) => {
    setCopiedApptId(apptId);
    setTimeout(() => setCopiedApptId(null), 2000);
    alert(`Automated ${channel} message dispatched to ${name}:\n\n"Dear ${name}, please confirm your appointment with Dr. Chen tomorrow. Reply YES to confirm or NO to reschedule."`);
    updateAppointmentStatus(apptId, 'CONFIRMED');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-foreground">Reception AI Copilot</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage clinical queues, confirm attendance, dispatch reminders, and query the copilot.
        </p>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: AI Copilot Prompt Panel - 5 Cols */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* AI Copilot Panel */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center space-x-2">
              <div className="bg-primary/20 text-primary p-2 rounded-xl">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Reception Copilot</h3>
                <p className="text-3xs text-muted-foreground">Ask operational calendar questions</p>
              </div>
            </div>

            <form onSubmit={handleCopilotAsk} className="space-y-3">
              <input
                type="text"
                value={copilotQuery}
                onChange={e => setCopilotQuery(e.target.value)}
                placeholder="Ask: 'Who should I call today?'..."
                className="w-full px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-xs focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/95 text-xs transition-all flex items-center justify-center cursor-pointer"
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                <span>Ask AI Copilot</span>
              </button>
            </form>

            {copilotResponse && (
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/25 text-xs text-foreground leading-relaxed animate-fade-in">
                <p className="font-semibold text-primary mb-1">Copilot Answer:</p>
                <p>{copilotResponse}</p>
              </div>
            )}
          </div>

          {/* Daily Front Desk Checklist */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">
              Daily Operational Checks
            </h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border">
                <div className="flex items-center space-x-2.5">
                  <span className="h-4.5 w-4.5 rounded-md border border-primary bg-primary/10 flex items-center justify-center text-primary text-[10px] font-bold">✓</span>
                  <span className="font-semibold text-foreground">Verify high-risk no-shows</span>
                </div>
                <span className="text-3xs text-muted-foreground font-medium">Completed</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border">
                <div className="flex items-center space-x-2.5">
                  <span className="h-4.5 w-4.5 rounded-md border border-primary bg-primary/10 flex items-center justify-center text-primary text-[10px] font-bold">✓</span>
                  <span className="font-semibold text-foreground">Review waitlist match suggestions</span>
                </div>
                <span className="text-3xs text-muted-foreground font-medium">Completed</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border">
                <div className="flex items-center space-x-2.5">
                  <span className="h-4.5 w-4.5 rounded-md border border-border flex items-center justify-center" />
                  <span className="font-semibold text-foreground">Audit doctor workload balance</span>
                </div>
                <span className="text-3xs text-primary font-black">1 Recommendation</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: High Risk and Confirmations - 7 Cols */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* High No-Show Risk Queue */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <span className="text-sm font-bold text-foreground flex items-center">
                <AlertTriangle className="mr-1.5 h-4 w-4 text-red-500" />
                <span>Outbound Call List (High No-Show Risk)</span>
              </span>
              <span className="text-xs text-muted-foreground">{highRiskAppts.length} patients</span>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar">
              {highRiskAppts.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-12">No high risk patients today.</p>
              ) : (
                highRiskAppts.map(appt => (
                  <div key={appt.id} className="p-4 rounded-xl bg-muted/30 border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-foreground">{appt.patientName}</h4>
                      <p className="text-3xs text-muted-foreground mt-0.5">
                        {appt.treatmentType} • {appt.doctorName}
                      </p>
                      <div className="flex items-center space-x-1.5 mt-2">
                        <span className="text-3xs text-red-500 font-extrabold bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">
                          {appt.noShowProbability}% Risk
                        </span>
                        <span className="text-3xs text-muted-foreground">{appt.patientPhone}</span>
                      </div>
                    </div>

                    {/* Interactive Buttons */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => simulateCall(appt.id, appt.patientName)}
                        className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/95 text-3xs font-bold flex items-center space-x-1 cursor-pointer"
                      >
                        <PhoneCall className="h-3.5 w-3.5" />
                        <span>Call</span>
                      </button>
                      <button
                        onClick={() => simulateText(appt.id, appt.patientName, 'WhatsApp')}
                        className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 text-3xs font-bold flex items-center space-x-1 cursor-pointer"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </button>
                      <button
                        onClick={() => simulateText(appt.id, appt.patientName, 'SMS')}
                        className="p-2 rounded-lg bg-muted border border-border text-foreground hover:bg-muted/80 text-3xs font-bold flex items-center space-x-1 cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>SMS</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Pending confirmations */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <span className="text-sm font-bold text-foreground">
                Pending Clinical Confirmations
              </span>
              <span className="text-xs text-muted-foreground">{pendingConfirmations.length} Pending</span>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar">
              {pendingConfirmations.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-12">All appointments are confirmed or completed!</p>
              ) : (
                pendingConfirmations.map(appt => (
                  <div key={appt.id} className="p-3 rounded-xl border border-border bg-muted/40 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-foreground">{appt.patientName}</h4>
                      <p className="text-3xs text-muted-foreground mt-0.5">
                        {appt.treatmentType} • {new Date(appt.start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => updateAppointmentStatus(appt.id, 'CONFIRMED')}
                        className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded border border-emerald-500/25 cursor-pointer"
                        title="Confirm Attendance"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => updateAppointmentStatus(appt.id, 'NOSHOW')}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded border border-red-500/25 cursor-pointer"
                        title="Mark No-Show"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
