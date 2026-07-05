'use client';

import React, { useState } from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  User, 
  Clock, 
  FileText, 
  Activity, 
  Calendar, 
  Check,
  Award,
  BookOpen,
  ClipboardList,
  Edit2
} from 'lucide-react';
import { Appointment } from '@/lib/mockData';

export default function DoctorDashboard() {
  const { appointments, doctors, activeClinic } = useSchedura();

  // Mock logged-in doctor as Dr. Helen Chen (doc-1)
  const currentDoctor = doctors.find(d => d.id === 'doc-1') || doctors[0];

  // Filter doctor appointments for today
  const doctorAppts = appointments.filter(
    a => a.doctorId === currentDoctor.id && a.clinicId === activeClinic.id && a.status !== 'CANCELLED'
  );

  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(doctorAppts[0] || null);
  const [clinicalNote, setClinicalNote] = useState('');
  const [notesHistory, setNotesHistory] = useState<{[key: string]: string[]}>({
    'pat-1': ['Patient has chronic mild chest tightness. Prescribed beta-blocker.', 'EKG exam completed. Heart rhythm normal.'],
    'pat-3': ['High BP log reviewed. Encouraged daily exercise.']
  });

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppt || !clinicalNote) return;

    const patientId = selectedAppt.patientId;
    const currentNotes = notesHistory[patientId] || [];
    const updated = [clinicalNote, ...currentNotes];
    
    setNotesHistory({
      ...notesHistory,
      [patientId]: updated
    });
    setClinicalNote('');
    alert('Clinical note successfully appended to patient record!');
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return 'text-emerald-500 font-extrabold';
      case 'NOSHOW':
        return 'text-red-500 font-extrabold';
      case 'COMPLETED':
        return 'text-blue-500 font-extrabold';
      default:
        return 'text-yellow-500 font-extrabold';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">Clinician Care Portal</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Overview of daily patients, treatment timelines, and clinical notes management for <span className="font-semibold text-foreground">{currentDoctor.name}</span>.
          </p>
        </div>

        {/* Doctor workload metrics */}
        <div className="flex space-x-2 bg-card border border-border p-2 rounded-xl">
          <div className="px-3 py-1.5 text-center">
            <p className="text-2xs font-extrabold text-muted-foreground uppercase">Workload Capacity</p>
            <p className="text-sm font-black text-foreground">{currentDoctor.workloadScore}%</p>
          </div>
          <div className="px-3 py-1.5 text-center border-l border-border">
            <p className="text-2xs font-extrabold text-muted-foreground uppercase">Appointments Today</p>
            <p className="text-sm font-black text-foreground">{doctorAppts.length}</p>
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Patient list for the doctor - 6 Cols */}
        <div className="lg:col-span-6 p-6 bg-card border border-border rounded-2xl space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-sm font-bold text-foreground flex items-center">
              <ClipboardList className="mr-1.5 h-4 w-4 text-primary" />
              <span>Today's Treatment Schedule</span>
            </span>
            <span className="text-xs text-muted-foreground">List View</span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1 no-scrollbar">
            {doctorAppts.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-12">No patient bookings registered for you today.</p>
            ) : (
              doctorAppts.map(appt => (
                <button
                  key={appt.id}
                  onClick={() => setSelectedAppt(appt)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between hover:shadow-md transition-all cursor-pointer ${
                    selectedAppt?.id === appt.id 
                      ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                      : 'border-border bg-card'
                  }`}
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-foreground">{appt.patientName}</h4>
                    <p className="text-3xs text-muted-foreground">
                      {appt.treatmentType} • {appt.treatmentDurationMinutes} mins
                    </p>
                    <div className="flex items-center space-x-1.5 text-3xs mt-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>
                        {new Date(appt.start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className={`text-3xs font-extrabold ${getStatusClass(appt.status)}`}>
                      {appt.status}
                    </p>
                    {appt.roomId && (
                      <p className="text-4xs text-muted-foreground mt-0.5">{appt.roomName}</p>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right: Notes & timelines - 6 Cols */}
        <div className="lg:col-span-6 space-y-6">
          
          {selectedAppt ? (
            <div className="p-6 bg-card border border-border rounded-2xl space-y-4">
              <div className="pb-2 border-b border-border">
                <h3 className="text-sm font-bold text-foreground">Clinical Chart: {selectedAppt.patientName}</h3>
                <p className="text-3xs text-muted-foreground mt-0.5">
                  Age/Gender: 40, Male • Phone: {selectedAppt.patientPhone}
                </p>
              </div>

              {/* Patient Note History */}
              <div className="space-y-2">
                <p className="text-3xs font-extrabold text-muted-foreground uppercase flex items-center">
                  <BookOpen className="mr-1 h-3.5 w-3.5 text-primary" />
                  <span>Clinical History / Diagnosis Logs</span>
                </p>

                <div className="bg-muted/40 p-3.5 rounded-xl border border-border space-y-2 max-h-32 overflow-y-auto no-scrollbar">
                  {(notesHistory[selectedAppt.patientId] || []).length === 0 ? (
                    <p className="text-3xs text-muted-foreground">No prior clinical logs recorded for this patient.</p>
                  ) : (
                    (notesHistory[selectedAppt.patientId] || []).map((note, index) => (
                      <div key={index} className="text-2xs text-foreground p-2 rounded bg-card border border-border/60">
                        {note}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Add Clinical Note Form */}
              <form onSubmit={handleSaveNote} className="space-y-3 pt-2 border-t border-border">
                <div>
                  <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1 flex items-center">
                    <Edit2 className="mr-1 h-3 w-3 text-primary" />
                    <span>Append New Chart Note</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={clinicalNote}
                    onChange={e => setClinicalNote(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-background border border-border text-xs focus:outline-none focus:border-primary resize-none"
                    placeholder="Enter diagnosis details, drug prescription, or follow-up timelines..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/95 text-xs rounded-xl transition-all shadow-md flex items-center justify-center cursor-pointer"
                >
                  <Check className="mr-1.5 h-3.5 w-3.5" />
                  <span>Save to Patient Record</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="p-6 bg-card border border-border rounded-2xl text-center py-20 text-muted-foreground space-y-2">
              <FileText className="h-10 w-10 mx-auto text-primary opacity-45 animate-pulse" />
              <p className="text-xs font-bold">Select a patient on the left to review medical history and chart notes.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
