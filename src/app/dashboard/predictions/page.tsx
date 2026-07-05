'use client';

import React from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  UserX, 
  Clock, 
  Activity, 
  CloudRain,
  ShieldCheck,
  TrendingDown,
  BrainCircuit
} from 'lucide-react';

export default function PredictionEngine() {
  const { appointments, doctors, activeClinic } = useSchedura();

  // Filter appts for active clinic
  const clinicAppts = appointments.filter(a => a.clinicId === activeClinic.id && a.status !== 'CANCELLED');
  
  // Sort by no-show probability descending
  const highRiskAppts = [...clinicAppts]
    .filter(a => a.status === 'PENDING' || a.status === 'CONFIRMED')
    .sort((a, b) => b.noShowProbability - a.noShowProbability);

  const getRiskColor = (prob: number) => {
    if (prob > 75) return 'text-red-500 bg-red-500/10 border-red-500/20';
    if (prob > 40) return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
    return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
  };

  const getBurnoutStatus = (energyScore: number) => {
    const risk = 100 - energyScore;
    if (risk > 70) return { label: 'CRITICAL BURNOUT RISK', color: 'text-red-500 bg-red-500/10 border-red-500/25' };
    if (risk > 45) return { label: 'Moderate Overload', color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/25' };
    return { label: 'Optimal/Energetic', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25' };
  };

  // Heuristic recommendations
  const recommendations = [
    {
      id: 'rec-1',
      title: 'Preemptive Call Required',
      desc: 'John Smith has a 92% no-show risk for tomorrow 9:30 AM due to travel distance & past missed visits. Contact patient immediately.',
      badge: 'Critical Action',
      badgeColor: 'bg-red-500/15 text-red-500'
    },
    {
      id: 'rec-2',
      title: 'Practitioner Workload Rebalance',
      desc: 'Dr. Helen Chen has 82% workload capacity. Suggest shifting generic follow-ups to Dr. Sarah Jenkins (45% capacity) to balance queue pressure.',
      badge: 'Efficiency Recommend',
      badgeColor: 'bg-indigo-500/15 text-indigo-500'
    },
    {
      id: 'rec-3',
      title: 'Late Arrival Correction',
      desc: 'Emily Davis has an 80% late-arrival prediction for 2:30 PM due to active traffic congestion forecasts. Suggest sending check-in reminder SMS 45m early.',
      badge: 'Operations Assist',
      badgeColor: 'bg-amber-500/15 text-amber-500'
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-foreground">AI Prediction Engine</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Decision support panel modeling patient attendance patterns, late timings, and clinician burnout risk indicators.
        </p>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
          <div className="p-3 bg-red-500/10 text-red-500 rounded-xl">
            <UserX className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black">28.4%</p>
            <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Base No-Show Rate</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <TrendingDown className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black">10.2%</p>
            <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Active No-Show (With AI)</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
            <CloudRain className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black">Rain Forecast</p>
            <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Weather Congestion Factor</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black">72.3%</p>
            <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Avg Doctor Workload</p>
          </div>
        </div>

      </div>

      {/* Main Predictions Split Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left: High-Risk Patient List - 7 Cols on desktop, 12 on tablet */}
        <div className="md:col-span-12 lg:col-span-7 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-sm font-bold text-foreground flex items-center">
              <BrainCircuit className="mr-1.5 h-4.5 w-4.5 text-primary animate-pulse" />
              <span>Real-time Patient Attendance Risk Rankings</span>
            </span>
            <span className="text-xs text-muted-foreground">Active list</span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1 no-scrollbar">
            {highRiskAppts.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-12">No pending/confirmed appointments scheduled.</p>
            ) : (
              highRiskAppts.map(appt => (
                <div key={appt.id} className="p-4 rounded-xl bg-muted/30 border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-foreground">{appt.patientName}</h4>
                    <p className="text-3xs text-muted-foreground mt-0.5">
                      {appt.treatmentType} • {appt.doctorName}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {appt.predictionFactors.map((f, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 bg-card border border-border rounded text-muted-foreground font-semibold">
                          {f}
                        </span>
                      ))}
                      {appt.weatherImpact && appt.weatherImpact !== 'None' && (
                        <span className="text-[10px] px-2 py-0.5 bg-amber-500/10 border border-amber-500/25 rounded text-amber-500 font-extrabold flex items-center space-x-0.5">
                          <CloudRain className="h-3 w-3" />
                          <span>{appt.weatherImpact}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0 self-start sm:self-center">
                    <div className="text-right">
                      <p className="text-2xs font-extrabold text-muted-foreground">No-Show Risk</p>
                      <p className="text-sm font-black text-foreground">{appt.noShowProbability}%</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded text-2xs font-black border ${getRiskColor(appt.noShowProbability)}`}>
                      {appt.noShowProbability > 75 ? 'HIGH RISK' : appt.noShowProbability > 40 ? 'MEDIUM' : 'SAFE'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Pane: Doctor workload & Recommendations - 5 Cols on desktop, 12 on tablet */}
        <div className="md:col-span-12 lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:space-y-6 lg:gap-0">
          
          {/* Doctor Load Scores */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">
              AI Doctor Energy & Burnout Score Monitor
            </h3>

            <div className="space-y-3">
              {doctors.filter(d => d.clinicId === activeClinic.id).map(doc => {
                const risk = 100 - doc.energyScore;
                const status = getBurnoutStatus(doc.energyScore);
                return (
                  <div key={doc.id} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-foreground">{doc.name} ({doc.specialty})</span>
                      <span className="text-muted-foreground">Energy: {doc.energyScore}% • Burnout Risk: {risk}%</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      {/* progress bar */}
                      <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                        <div 
                          className="h-full rounded-full" 
                          style={{ width: `${doc.energyScore}%`, backgroundColor: doc.color }}
                        />
                      </div>
                      <span className={`px-2 py-0.5 rounded text-3xs font-extrabold leading-none border ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Copilot Recommendation Logs */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest flex items-center justify-between">
              <span>Smart Recommendations</span>
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            </h3>

            <div className="space-y-3.5">
              {recommendations.map(rec => (
                <div key={rec.id} className="p-3.5 rounded-xl border border-border bg-muted/40 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-foreground">{rec.title}</span>
                    <span className={`px-2 py-0.5 rounded font-black text-3xs ${rec.badgeColor}`}>
                      {rec.badge}
                    </span>
                  </div>
                  <p className="text-2xs text-muted-foreground leading-snug">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
