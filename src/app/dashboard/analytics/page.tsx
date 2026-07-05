'use client';

import React from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line
} from 'recharts';
import { 
  Activity, 
  DollarSign, 
  Users, 
  Clock, 
  TrendingDown, 
  Sparkles,
  HelpCircle,
  FileSpreadsheet,
  Star
} from 'lucide-react';

export default function AnalyticsCenter() {
  const { activeClinic, doctors } = useSchedura();

  // Filter doctors for active clinic
  const clinicDocs = doctors.filter(d => d.clinicId === activeClinic.id);

  // Mock datasets
  const noShowTrendData = [
    { month: 'Jan', baseline: 28, current: 24 },
    { month: 'Feb', baseline: 28, current: 20 },
    { month: 'Mar', baseline: 28, current: 17 },
    { month: 'Apr', baseline: 28, current: 13 },
    { month: 'May', baseline: 28, current: 10 },
    { month: 'Jun', baseline: 28, current: 8 }
  ];

  const waitTimeData = [
    { month: 'Jan', waitMinutes: 28 },
    { month: 'Feb', waitMinutes: 24 },
    { month: 'Mar', waitMinutes: 21 },
    { month: 'Apr', waitMinutes: 16 },
    { month: 'May', waitMinutes: 13 },
    { month: 'Jun', waitMinutes: 11 }
  ];

  const revenueData = [
    { month: 'Jan', lost: 18500, recovered: 3500 },
    { month: 'Feb', lost: 18500, recovered: 5200 },
    { month: 'Mar', lost: 18500, recovered: 7800 },
    { month: 'Apr', lost: 18500, recovered: 9900 },
    { month: 'May', lost: 18500, recovered: 11200 },
    { month: 'Jun', lost: 18500, recovered: 12400 }
  ];

  // Multi-Clinic Comparison dataset
  const clinicUtilization = [
    { name: 'Clinic A (Downtown)', utilization: 85 },
    { name: 'Clinic B (Westside)', utilization: 65 },
    { name: 'Clinic C (Eastside)', utilization: 72 },
    { name: 'Clinic D (Northside)', utilization: 90 }
  ];

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">Analytics Center</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Operational dashboard detailing clinic bottlenecks, scheduling efficiency, and multi-location comparisons.
          </p>
        </div>

        <button
          onClick={() => alert('Exporting PDF operational summary...')}
          className="inline-flex items-center px-4 py-2 border border-border bg-card text-foreground hover:bg-muted text-xs font-bold rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <FileSpreadsheet className="mr-1.5 h-4 w-4 text-primary" />
          <span>Export Audit Sheet</span>
        </button>
      </div>

      {/* KPI summaries */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black">$12,400</p>
            <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Recovered Revenue (June)</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
          <div className="p-3 bg-red-500/10 text-red-500 rounded-xl">
            <TrendingDown className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black">8.0%</p>
            <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Active No-Show Rate</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border flex items-center space-x-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-black">11 mins</p>
            <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Average Patient Wait Time</p>
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* No-show rate Area Chart - 6 Cols */}
        <div className="md:col-span-6 lg:col-span-6 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div>
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">No-Show Rate Optimization Trend</h3>
            <p className="text-2xs text-muted-foreground mt-0.5">Compares baseline industry no-shows vs Schedura active metrics</p>
          </div>

          <div className="h-64 w-full text-xs font-semibold">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={noShowTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="month" tickLine={false} />
                <YAxis unit="%" tickLine={false} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="baseline" name="Baseline Industry" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorBaseline)" />
                <Area type="monotone" dataKey="current" name="Schedura AI Active" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorCurrent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Leak vs Recovered - 6 Cols */}
        <div className="md:col-span-6 lg:col-span-6 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div>
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">Revenue Lost vs Revenue Recovered</h3>
            <p className="text-2xs text-muted-foreground mt-0.5">Visualizes compounding monthly billing savings</p>
          </div>

          <div className="h-64 w-full text-xs font-semibold">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="month" tickLine={false} />
                <YAxis unit="$" tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="lost" name="Potential Loss" fill="#ef4444" radius={[4, 4, 0, 0]} opacity={0.6} />
                <Bar dataKey="recovered" name="AI Savings" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Doctor Performance & Rating Grid - 6 Cols */}
        <div className="md:col-span-6 lg:col-span-6 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div>
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">Practitioner Performance Metrics</h3>
            <p className="text-2xs text-muted-foreground mt-0.5">Clinic ratings, patients handled, and daily revenue statistics</p>
          </div>

          <div className="space-y-2 text-2xs overflow-y-auto max-h-64 pr-1 no-scrollbar pt-2">
            <div className="grid grid-cols-12 gap-2 text-muted-foreground font-black border-b border-border pb-1">
              <span className="col-span-4 uppercase">Name</span>
              <span className="col-span-3 uppercase">Rating</span>
              <span className="col-span-2 uppercase">Patients</span>
              <span className="col-span-3 uppercase text-right">Revenue</span>
            </div>

            {clinicDocs.map(doc => (
              <div key={doc.id} className="grid grid-cols-12 gap-2 py-2 border-b border-border/60 items-center font-semibold">
                <span className="col-span-4 text-foreground font-bold">{doc.name}</span>
                <span className="col-span-3 flex items-center text-amber-500 font-extrabold">
                  <Star className="h-3 w-3 fill-amber-500 mr-1 shrink-0" />
                  <span>{doc.rating}</span>
                </span>
                <span className="col-span-2 text-foreground">{doc.patientsPerDay}/day</span>
                <span className="col-span-3 text-right text-emerald-500 font-black">${doc.revenueGenerated}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-Clinic utilization bar chart - 6 Cols */}
        <div className="md:col-span-6 lg:col-span-6 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div>
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">Multi-Clinic Capacity Utilization</h3>
            <p className="text-2xs text-muted-foreground mt-0.5">Capacity ratings across all active healthcare groups</p>
          </div>

          <div className="h-64 w-full text-xs font-semibold">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clinicUtilization} layout="vertical" margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
                <XAxis type="number" unit="%" tickLine={false} />
                <YAxis dataKey="name" type="category" width={110} tickLine={false} />
                <Tooltip />
                <Bar dataKey="utilization" name="Active Utilization" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
