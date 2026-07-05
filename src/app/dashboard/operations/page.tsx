'use client';

import React from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  Workflow, 
  Sparkles, 
  Users, 
  Clock, 
  TrendingUp, 
  Activity, 
  Bot, 
  ArrowRight,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Heart,
  Sliders,
  Settings
} from 'lucide-react';

export default function OperationsCenter() {
  const { queue, doctors, activeClinic } = useSchedura();

  // Sort queue by priority score descending
  const prioritizedQueue = [...queue].sort((a, b) => b.priorityScore - a.priorityScore);

  // Staffing Projections mock data
  const staffingNeeds = [
    { role: 'Receptionist', needed: 2, rostered: 2, status: 'STABLE', color: 'text-emerald-500 bg-emerald-500/10' },
    { role: 'Dental Assistant', needed: 4, rostered: 3, status: 'SHORT 1 STAFF', color: 'text-red-500 bg-red-500/10 border-red-500/25 font-black' },
    { role: 'Triage Nurse', needed: 5, rostered: 5, status: 'STABLE', color: 'text-emerald-500 bg-emerald-500/10' }
  ];

  // AI Recommendation Engine cards
  const aiRecommendations = [
    {
      id: 'rec-1',
      type: 'Capacity Adjustment',
      title: 'Hire Another Dental Hygienist',
      desc: 'Dental chair utilization reaches 97% on Tuesdays, creating a bottleneck that delays orthopedic prep by 22m. Hiring a part-time hygienist solves the gap.',
      impact: '+$3,800 Monthly Billing Net'
    },
    {
      id: 'rec-2',
      type: 'Scheduling Policy',
      title: 'Extend Monday Check-in Hours',
      desc: 'Monday evening slots (4:00 PM - 6:00 PM) show a compounding traffic delay forecast of 32m. Extending clinic checks by 30m offsets queue overflows.',
      impact: '-45% Peak Delays'
    },
    {
      id: 'rec-3',
      type: 'Resource Allocation',
      title: 'Deploy Portable X-Ray unit to Room 103',
      desc: 'Scheduled maintenance on X-Ray Scanner is slowing down orthodontic preps. Re-routing the portable unit to Orthopedics Suite clears the queue.',
      impact: '-15m Average Patient Wait Time'
    }
  ];

  const getPriorityBadge = (score: number) => {
    if (score > 80) return 'bg-red-500/20 text-red-500 border border-red-500/30';
    if (score > 50) return 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30';
    return 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30';
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-foreground">Operations Center</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Orchestrate queue prioritizing, clinic capacities, staffing forecasts, and operational recommendations.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Column: AI Queue Management - 7 Cols on desktop, 12 on tablet */}
        <div className="md:col-span-12 lg:col-span-7 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-sm font-bold text-foreground flex items-center">
              <Sliders className="mr-1.5 h-4.5 w-4.5 text-primary" />
              <span>AI Priority-Based Queue Management</span>
            </span>
            <span className="text-xs text-muted-foreground font-semibold">Priority Sorted</span>
          </div>

          <p className="text-3xs text-muted-foreground leading-relaxed">
            Unlike static first-come-first-served queues, Schedura AI ranks waiting patients dynamically based on medical urgency, arrival delays, and doctor availability scores.
          </p>

          <div className="space-y-3">
            {prioritizedQueue.map(q => (
              <div key={q.id} className="p-4 rounded-xl bg-muted/30 border border-border flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-foreground flex items-center">
                    <span>{q.patientName}</span>
                    <span className={`ml-2 px-1.5 py-0.2 rounded text-[8px] font-black uppercase ${getPriorityBadge(q.priorityScore)}`}>
                      Score: {q.priorityScore}
                    </span>
                  </h4>
                  <p className="text-3xs text-muted-foreground">
                    Assigned Room: {q.roomName} • Status: <span className="font-semibold text-primary">{q.status}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-4 shrink-0">
                  <div className="text-right">
                    <p className="text-4xs text-muted-foreground uppercase">Wait Duration</p>
                    <p className="text-xs font-black text-foreground">{q.waitTimeMinutes} mins</p>
                  </div>
                  <button
                    onClick={() => alert(`Routing patient to consulting room...`)}
                    className="px-2.5 py-1 bg-primary text-primary-foreground text-3xs font-extrabold rounded-lg hover:bg-primary/95 transition-colors cursor-pointer"
                  >
                    Direct Patient
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Staff Workloads & AI Recommendations - 5 Cols on desktop, 12 on tablet */}
        <div className="md:col-span-12 lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:space-y-6 lg:gap-0">
          
          {/* Staff Workload Projections */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest flex items-center justify-between">
              <span>Tomorrow's Staffing Projections</span>
              <Users className="h-4 w-4 text-primary" />
            </h3>

            <div className="space-y-3 text-2xs">
              {staffingNeeds.map(item => (
                <div key={item.role} className="p-3 rounded-xl border border-border bg-muted/20 flex items-center justify-between font-semibold">
                  <div>
                    <span className="text-foreground">{item.role}s</span>
                    <p className="text-3xs text-muted-foreground mt-0.5">Projected demand: {item.needed}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-3xs border ${item.color}`}>
                    {item.status} ({item.rostered}/{item.needed})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Operations Recommendation Engine */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest flex items-center justify-between">
              <span>AI Operational Recommendation Logs</span>
              <Bot className="h-4.5 w-4.5 text-primary animate-pulse" />
            </h3>

            <div className="space-y-3.5">
              {aiRecommendations.map(rec => (
                <div key={rec.id} className="p-3.5 rounded-xl border border-border bg-muted/40 space-y-2">
                  <div className="flex justify-between items-center text-3xs font-extrabold">
                    <span className="text-primary uppercase tracking-wider">{rec.type}</span>
                    <span className="text-emerald-500 font-black">{rec.impact}</span>
                  </div>
                  <h4 className="text-xs font-bold text-foreground">{rec.title}</h4>
                  <p className="text-3xs text-muted-foreground leading-normal">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
