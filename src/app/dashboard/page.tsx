'use client';

import React, { useState } from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  Sparkles, 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  Zap, 
  Play, 
  RefreshCw,
  Users,
  Building,
  CheckCircle,
  AlertOctagon,
  Bot,
  Laptop,
  ArrowRight,
  TrendingDown,
  ShieldAlert,
  Sliders,
  Database
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AIAgent } from '@/lib/mockData';

export default function CommandCenter() {
  const { 
    doctors, 
    activeClinic, 
    queue, 
    equipment,
    agents,
    refreshData,
    triggerSelfHealing,
    runSimulation
  } = useSchedura();

  const [simDocId, setSimDocId] = useState('doc-1');
  const [simResults, setSimResults] = useState<any>(null);
  
  // Disturbance Injection State
  const [disrupted, setDisrupted] = useState(false);
  const [healed, setHealed] = useState(false);

  // Selected Agent for logs
  const [selectedAgent, setSelectedAgent] = useState<AIAgent>(agents[5] || agents[0]); // defaults to Operations

  // AI Executive Copilot Query
  const [copilotQuery, setCopilotQuery] = useState('Select an inquiry query...');
  const [copilotResponse, setCopilotResponse] = useState<string | null>(null);

  const handleRunSim = () => {
    const res = runSimulation(simDocId);
    setSimResults(res);
  };

  const handleInjectDisruption = () => {
    setDisrupted(true);
    setHealed(false);
    alert('Operational Disruption Injected:\n\n1. Dr. Helen Chen (doc-1) reported sick leave.\n2. Low match score slot cancelled.\n3. Traffic delays detected on I-95.');
  };

  const handleSelfHeal = () => {
    const res = triggerSelfHealing();
    setHealed(true);
    setDisrupted(false);
    alert(`Self-Healing Completed!\n\n- Reallocated ${res.reassignedCount} appointments from Dr. Chen.\n- Auto-filled cancelled slot from waitlist.\n- Shifted traffic-delayed patient slots by 20m.`);
  };

  const handleCopilotAsk = (query: string) => {
    setCopilotQuery(query);
    if (query.includes('yesterday')) {
      setCopilotResponse("Yesterday's efficiency was affected by: 9 client cancellations, 3 late doctor arrivals (average delay 18m due to rain), and an assistant staffing shortage. Expected revenue decreased by $3,100, of which $1,800 was recovered via waitlist auto-fills.");
    } else if (query.includes('staffing')) {
      setCopilotResponse("Operations recommendations: Demand forecasts project tomorrow's capacity at 98%. Reallocate 2 assistants to Dental hygiene, hire another part-time dentist to offset Tuesday overload spikes, and extend Saturday check-in hours by 1h.");
    } else if (query.includes('equipment')) {
      setCopilotResponse("Equipment Status: X-Ray Scanner is undergoing scheduled maintenance (3 days remaining). Suggest routing all orthopedics reviews to Room 103's portable unit. MRI Core is fully available.");
    }
  };

  const forecastData = [
    { name: 'Standard (Option A)', revenue: 15000 },
    { name: 'Optimized (Option B)', revenue: 19200 }
  ];

  const getAgentStatusColor = (status: string) => {
    switch (status) {
      case 'ALERT': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'EXECUTING': return 'text-primary bg-primary/10 border-primary/20 animate-pulse';
      case 'ANALYZING': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getEquipmentStatusBadge = (status: string) => {
    switch (status) {
      case 'IN_USE': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'MAINTENANCE': return 'text-red-500 bg-red-500/10 border-red-500/20';
      default: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Warning Capacity Banner */}
      <div className="p-3.5 rounded-xl border border-amber-500/25 bg-amber-500/5 text-xs text-foreground flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-fade-in">
        <div className="flex items-center space-x-2">
          <AlertOctagon className="h-5 w-5 text-amber-500 shrink-0" />
          <span>
            <strong className="font-bold">Capacity Overflow Threat:</strong> Monday schedule utilization is forecasted at <strong className="font-bold">98%</strong>. Burnout risks are compounding.
          </span>
        </div>
        <button
          onClick={() => alert('AI rescheduled 12 non-critical slots to Tuesday. Doctor wellness scores recovered!')}
          className="px-3 py-1 bg-amber-500 text-white font-extrabold rounded-lg hover:bg-amber-600 text-3xs shrink-0 cursor-pointer transition-colors"
        >
          Reschedule 12 Gaps to Tuesday
        </button>
      </div>

      {/* Flagship Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-primary text-3xs font-extrabold uppercase mb-1">
            <Sparkles className="h-3 w-3" />
            <span>AI Operating System Control</span>
          </div>
          <h1 className="text-2xl font-black text-foreground">AI Command Center</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Clinic: <span className="font-semibold text-foreground">{activeClinic.name}</span> • Live Weather Forecast: <span className="font-semibold text-primary">Rain & Traffic Congestion Warning</span>
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={refreshData}
            className="p-2 border border-border bg-card rounded-lg text-muted-foreground hover:text-foreground transition-all focus:outline-none cursor-pointer"
            title="Refresh Live Metrics"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Digital Twin Metrics Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-card border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-primary/5 rounded-full blur-xl" />
          <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Doctor Utilization</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="text-2xl font-black">{disrupted ? '55%' : '91%'}</span>
            <span className="text-3xs text-emerald-500 font-extrabold">Optimal</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted mt-3 overflow-hidden">
            <div className="h-full bg-primary" style={{ width: disrupted ? '55%' : '91%' }} />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-accent/5 rounded-full blur-xl" />
          <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Average Wait Time</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="text-2xl font-black">{disrupted ? '38m' : '17m'}</span>
            <span className={disrupted ? 'text-red-500 text-3xs font-extrabold' : 'text-emerald-500 text-3xs font-extrabold'}>
              {disrupted ? 'Congested' : 'Normal'}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-muted mt-3 overflow-hidden">
            <div className="h-full bg-accent" style={{ width: disrupted ? '90%' : '45%' }} />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-indigo-500/5 rounded-full blur-xl" />
          <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Predicted No-Shows</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="text-2xl font-black">{healed ? '1' : disrupted ? '6' : '4'}</span>
            <span className="text-3xs text-muted-foreground">Patients flagged</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted mt-3 overflow-hidden">
            <div className="h-full bg-indigo-500" style={{ width: healed ? '15%' : disrupted ? '80%' : '55%' }} />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-card border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-rose-500/5 rounded-full blur-xl" />
          <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Expected Overtime</p>
          <div className="flex items-baseline space-x-1.5 mt-2">
            <span className="text-2xl font-black">{disrupted ? '4.5 hrs' : healed ? '0.5 hrs' : '2.0 hrs'}</span>
            <span className="text-3xs text-muted-foreground">Triage buffer active</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted mt-3 overflow-hidden">
            <div className="h-full bg-rose-500" style={{ width: disrupted ? '95%' : healed ? '20%' : '60%' }} />
          </div>
        </div>

      </div>

      {/* Main Command Center Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Column: Diagnostics Anomalies & Multi-AI Agent Control - 8 Cols */}
        <div className="md:col-span-12 lg:col-span-8 space-y-6">
          
          {/* Scheduling Health Diagnostics (Anomalies & Self-Healing Actions) */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <span className="text-sm font-bold text-foreground flex items-center">
                <Zap className="mr-1.5 h-4.5 w-4.5 text-amber-500 animate-bounce" />
                <span>Scheduling Health Diagnostics (Self-Healing Area)</span>
              </span>

              <button
                onClick={handleInjectDisruption}
                className="px-2.5 py-1 text-3xs font-black rounded border border-red-500/30 text-red-500 bg-red-500/5 hover:bg-red-500/10 cursor-pointer"
              >
                Inject Disruption
              </button>
            </div>

            <div className="space-y-3">
              {!disrupted && !healed && (
                <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 text-xs text-foreground flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="font-semibold">All clinic calendars running at optimal capacity. No anomalies detected.</span>
                  </div>
                  <span className="text-3xs text-emerald-500 font-extrabold uppercase">Stable</span>
                </div>
              )}

              {disrupted && (
                <div className="space-y-3 animate-slide-up">
                  <div className="p-4 rounded-xl border border-red-500/35 bg-red-500/5 text-xs flex items-center justify-between">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-red-500">Clinician Emergency Absence</h4>
                        <p className="text-muted-foreground mt-0.5">Dr. Helen Chen reported sick leave. 3 patient slots tomorrow are conflicted.</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-red-500 text-white font-black text-3xs rounded shrink-0">CRITICAL</span>
                  </div>

                  <div className="p-4 rounded-xl border border-yellow-500/35 bg-yellow-500/5 text-xs flex items-center justify-between">
                    <div className="flex items-start space-x-3">
                      <AlertOctagon className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-yellow-500">Active Traffic Congestion Delay</h4>
                        <p className="text-muted-foreground mt-0.5">Heavy congestion on I-95. John Smith (10:30 AM slot) lives 28 miles away; expected 20m late.</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-yellow-500 text-white font-black text-3xs rounded shrink-0">DELAY FORECAST</span>
                  </div>

                  {/* Self Healing Action CTA */}
                  <button
                    onClick={handleSelfHeal}
                    className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-black rounded-xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center space-x-2 animate-pulse cursor-pointer"
                  >
                    <Sparkles className="h-5 w-5 animate-spin-slow text-amber-300" />
                    <span>AI Self-Healing Schedule: Resolve Anomalies</span>
                  </button>
                </div>
              )}

              {healed && (
                <div className="space-y-3 animate-fade-in">
                  <div className="p-4 rounded-xl border border-emerald-500/35 bg-emerald-500/5 text-xs flex items-center justify-between">
                    <div className="flex items-start space-x-3">
                      <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-emerald-500">AI Self-Healing Complete: Stable</h4>
                        <p className="text-muted-foreground mt-0.5">
                          - Reassigned all tomorrow's patient slots from Dr. Helen Chen to Dr. Sarah Jenkins.<br />
                          - Pulled Sarah Connor from Critical Waitlist to fill empty dentist slots.<br />
                          - Shifted John Smith's appointment time from 10:30 to 10:50 AM due to I-95 delay forecasts, and auto-dispatched WhatsApp update.
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-emerald-500 text-white font-black text-3xs rounded shrink-0">HEALED</span>
                  </div>

                  <button
                    onClick={() => { setHealed(false); setDisrupted(false); }}
                    className="w-full py-2 bg-muted hover:bg-muted/80 text-foreground text-xs font-bold rounded-xl border border-border transition-all cursor-pointer"
                  >
                    Reset Diagnostics
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Multi-AI Agent Control Room */}
          <div className="p-6 bg-card border border-border rounded-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <span className="text-sm font-bold text-foreground flex items-center">
                <Bot className="mr-1.5 h-4.5 w-4.5 text-primary" />
                <span>Multi-AI Agent Core Architecture</span>
              </span>
              <span className="text-xs text-muted-foreground font-semibold">Click agent to load logs</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {agents.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-24 ${
                    selectedAgent.id === agent.id 
                      ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                      : 'border-border bg-muted/20 hover:bg-muted/40'
                  }`}
                >
                  <div>
                    <h4 className="text-2xs font-extrabold text-foreground leading-snug">{agent.name}</h4>
                    <p className="text-[9px] text-muted-foreground">{agent.role}</p>
                  </div>
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-black tracking-wider uppercase inline-block border ${getAgentStatusColor(agent.status)}`}>
                    {agent.status}
                  </span>
                </button>
              ))}
            </div>

            {/* Selected Agent Logs Panel */}
            <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-2">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-foreground">
                <Database className="h-4 w-4 text-primary" />
                <span>Execution Logs: {selectedAgent.name}</span>
              </div>
              <div className="space-y-1.5 text-[11px] font-mono text-muted-foreground leading-normal max-h-24 overflow-y-auto no-scrollbar">
                {selectedAgent.logs.map((log, index) => (
                  <div key={index} className="flex items-start space-x-1">
                    <span className="text-primary shrink-0">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Equipment Intelligence Tracker */}
          <div className="p-6 bg-card border border-border rounded-2xl space-y-4">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">
              Live Clinical Resource & Equipment Intelligence
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {equipment.map((eq) => (
                <div key={eq.id} className="p-3.5 rounded-xl border border-border bg-muted/20 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-extrabold text-foreground">{eq.name}</span>
                    <p className="text-3xs text-muted-foreground mt-0.5">Last Maintained: {eq.lastMaintenance}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-2 border-t border-border/60">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase border ${getEquipmentStatusBadge(eq.status)}`}>
                      {eq.status}
                    </span>
                    {eq.daysRemaining && (
                      <span className="text-4xs text-red-500 font-extrabold">{eq.daysRemaining} days left</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Simulations, Forecasts, and Executive Copilot Sidebar - 4 Cols */}
        <div className="md:col-span-12 lg:col-span-4 space-y-6">
          
          {/* AI Executive Copilot Sidebar */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-bold text-foreground">AI Executive Copilot</h3>
            </div>
            
            <p className="text-3xs text-muted-foreground leading-relaxed">
              Query our operations business analyst agent regarding clinic bottlenecks, revenue decrease causes, or staffing forecasts.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => handleCopilotAsk("Why was yesterday slow?")}
                className="w-full text-left p-2.5 rounded-lg border border-border hover:border-primary bg-background text-[11px] font-bold text-foreground transition-all cursor-pointer"
              >
                "Why was yesterday slow?"
              </button>
              <button
                onClick={() => handleCopilotAsk("Evaluate staffing levels needed for tomorrow")}
                className="w-full text-left p-2.5 rounded-lg border border-border hover:border-primary bg-background text-[11px] font-bold text-foreground transition-all cursor-pointer"
              >
                "Evaluate staffing levels needed..."
              </button>
              <button
                onClick={() => handleCopilotAsk("Assess active equipment maintenance schedules")}
                className="w-full text-left p-2.5 rounded-lg border border-border hover:border-primary bg-background text-[11px] font-bold text-foreground transition-all cursor-pointer"
              >
                "Assess equipment schedules..."
              </button>
            </div>

            {copilotResponse && (
              <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/20 text-2xs text-foreground leading-normal animate-fade-in space-y-1">
                <p className="font-extrabold text-primary flex items-center uppercase text-[10px] tracking-wider">
                  <Sparkles className="mr-1 h-3.5 w-3.5" />
                  <span>Executive Copilot Analysis</span>
                </p>
                <p>{copilotResponse}</p>
              </div>
            )}
          </div>

          {/* AI Simulation Panel */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <div className="flex items-center space-x-2">
              <Laptop className="h-4.5 w-4.5 text-primary" />
              <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">AI Simulation Sandbox</h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-4xs font-bold text-muted-foreground uppercase mb-1">Simulate Absence of:</label>
                <select
                  value={simDocId}
                  onChange={e => { setSimDocId(e.target.value); setSimResults(null); }}
                  className="w-full px-2 py-1.5 text-xs rounded-lg bg-background border border-border focus:outline-none"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleRunSim}
                className="w-full py-2 bg-primary hover:bg-primary/95 text-white text-xs font-bold rounded-lg transition-all cursor-pointer"
              >
                Simulate Vacations
              </button>
            </div>

            {simResults && (
              <div className="pt-3 border-t border-border space-y-2 animate-fade-in text-[10px]">
                <div className="grid grid-cols-2 gap-2 text-center font-bold">
                  <div className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-500">
                    <p className="text-sm font-black">+{simResults.waitTimeIncreasePercent}%</p>
                    <p className="text-[8px] uppercase tracking-widest mt-0.5">Wait Time</p>
                  </div>
                  <div className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-500">
                    <p className="text-sm font-black">-${simResults.revenueLossDollars}</p>
                    <p className="text-[8px] uppercase tracking-widest mt-0.5">Billing Loss</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* AI Financial Revenue forecast comparison */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <div>
              <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">Revenue Forecast Comparison</h3>
              <p className="text-3xs text-muted-foreground mt-0.5">Daily projected billing outcomes: Standard vs Optimized schedules</p>
            </div>

            <div className="h-32 w-full text-xs font-bold">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -40, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenueCenter" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="name" tickLine={false} />
                  <YAxis tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenueCenter)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-3xs font-extrabold rounded-xl flex items-center justify-between">
              <span>Recommendation: Schedule Option B</span>
              <span>+$4,200 Savings</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
