'use client';

import React, { useState } from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  Workflow, 
  Sparkles, 
  CheckCircle, 
  Play, 
  Plus, 
  HelpCircle, 
  Trash2, 
  Eye,
  Logs,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

export default function AutomationCenter() {
  const { workflows, auditLogs } = useSchedura();
  const [activeFlows, setActiveFlows] = useState(workflows);

  const toggleWorkflow = (id: string) => {
    const updated = activeFlows.map(w => {
      if (w.id === id) {
        const nextState = !w.active;
        alert(`Workflow "${w.name}" has been ${nextState ? 'ENABLED' : 'DISABLED'}.`);
        return { ...w, active: nextState };
      }
      return w;
    });
    setActiveFlows(updated);
  };

  // Filter audit logs relating to system or AI updates
  const automationLogs = auditLogs.filter(
    log => log.userRole === 'SYSTEM' || log.userRole === 'AI_AGENT' || log.action.includes('Auto')
  );

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">Automation Center</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Orchestrate notification campaigns, auto-waitlist rules, and calendar triggers.
          </p>
        </div>

        <button
          onClick={() => alert('Custom workflow builder is locked in sandbox mode.')}
          className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-bold rounded-xl transition-all shadow-md cursor-pointer"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          <span>Create Workflow</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Pipelines List - 7 Cols */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-sm font-bold text-foreground flex items-center">
              <Workflow className="mr-1.5 h-4.5 w-4.5 text-primary" />
              <span>Active Automated Pipelines</span>
            </span>
            <span className="text-xs text-muted-foreground">Rules active</span>
          </div>

          <div className="space-y-4">
            {activeFlows.map(flow => (
              <div 
                key={flow.id} 
                className={`p-5 rounded-2xl border transition-all duration-200 ${
                  flow.active 
                    ? 'border-primary/30 bg-primary/2.5' 
                    : 'border-border bg-card opacity-65'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-extrabold text-foreground flex items-center">
                      <span>{flow.name}</span>
                      {flow.active && (
                        <span className="ml-2.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 text-[10px] rounded font-black uppercase">
                          Active
                        </span>
                      )}
                    </h4>
                    <p className="text-2xs text-muted-foreground mt-1">
                      Trigger rule: <span className="font-semibold text-primary">{flow.trigger}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => toggleWorkflow(flow.id)}
                    className="p-1 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer focus:outline-none"
                  >
                    {flow.active ? (
                      <ToggleRight className="h-7 w-7 text-primary" />
                    ) : (
                      <ToggleLeft className="h-7 w-7 text-muted-foreground" />
                    )}
                  </button>
                </div>

                {/* Steps configuration */}
                <div className="mt-4 pt-4 border-t border-border/60 space-y-2">
                  <p className="text-3xs font-extrabold text-muted-foreground uppercase tracking-widest">Automation Action Sequence</p>
                  <div className="space-y-2">
                    {flow.steps.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-center space-x-2 text-2xs">
                        <span className="h-5 w-5 bg-card border border-border flex items-center justify-center rounded font-black text-muted-foreground">
                          {sIdx + 1}
                        </span>
                        <span className="text-foreground/90 font-medium">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-3xs font-semibold text-muted-foreground pt-3 border-t border-dashed border-border">
                  <span>Run History: {flow.runCount} executions</span>
                  <span>Auto-optimized</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Execution History Log - 5 Cols */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-card border border-border space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-sm font-bold text-foreground flex items-center">
              <Logs className="mr-1.5 h-4.5 w-4.5 text-primary" />
              <span>Automation Trigger Logs</span>
            </span>
            <span className="text-xs text-muted-foreground">Immutable logs</span>
          </div>

          <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1 no-scrollbar">
            {automationLogs.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-12">No automation activities fired yet.</p>
            ) : (
              automationLogs.map(log => (
                <div key={log.id} className="p-3 rounded-xl bg-muted/40 border border-border space-y-1">
                  <div className="flex justify-between items-center text-3xs font-extrabold">
                    <span className="text-primary">{log.action}</span>
                    <span className="text-muted-foreground">
                      {new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                  <p className="text-2xs text-foreground font-medium leading-relaxed">{log.details}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
