'use client';

import React, { useState } from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  Sparkles, 
  Plus, 
  Calendar as CalendarIcon, 
  MapPin, 
  User, 
  Clock, 
  Check, 
  X, 
  AlertOctagon, 
  Workflow,
  Search,
  CheckCircle,
  HelpCircle,
  Stethoscope,
  Maximize2
} from 'lucide-react';
import { Appointment, Doctor } from '@/lib/mockData';

export default function SmartCalendar() {
  const { 
    appointments, 
    doctors, 
    activeClinic, 
    updateAppointmentStatus, 
    addAppointment, 
    deleteAppointment,
    runScheduleOptimizer,
    waitlist,
    assignWaitlistToSlot
  } = useSchedura();

  const [selectedDate, setSelectedDate] = useState<string>('2026-07-06');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('all');
  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  
  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newApptPatient, setNewApptPatient] = useState('pat-1'); // John Smith
  const [newApptDoc, setNewApptDoc] = useState('doc-1');
  const [newApptTime, setNewApptTime] = useState('09:30');
  const [newApptDate, setNewApptDate] = useState('2026-07-06');
  const [newApptType, setNewApptType] = useState('General Check-up');
  const [newApptDuration, setNewApptDuration] = useState(30);

  // Filter appointments by selected date and doctor
  const filteredAppointments = appointments.filter(appt => {
    const isSameDate = appt.start.startsWith(selectedDate);
    const matchesDoc = selectedDoctorId === 'all' || appt.doctorId === selectedDoctorId;
    const matchesClinic = appt.clinicId === activeClinic.id;
    return isSameDate && matchesDoc && matchesClinic && appt.status !== 'CANCELLED';
  });

  const getDoctorColor = (docId: string) => {
    const doc = doctors.find(d => d.id === docId);
    return doc?.color || '#cbd5e1';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
      case 'NOSHOW':
        return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'COMPLETED':
        return 'bg-blue-500/10 text-blue-500 border border-border';
      default:
        return 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20';
    }
  };

  const hours = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', 
    '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const doc = doctors.find(d => d.id === newApptDoc);
    const startISO = `${newApptDate}T${newApptTime}:00`;
    
    // calculate end time
    const [h, m] = newApptTime.split(':').map(Number);
    let endMin = m + newApptDuration;
    let endHour = h;
    if (endMin >= 60) {
      endHour += Math.floor(endMin / 60);
      endMin = endMin % 60;
    }
    const pad = (n: number) => n.toString().padStart(2, '0');
    const endISO = `${newApptDate}T${pad(endHour)}:${pad(endMin)}:00`;

    const created = addAppointment({
      patientId: newApptPatient,
      patientName: newApptPatient === 'pat-1' ? 'John Smith' : 'Sarah Connor',
      patientPhone: '(555) 883-9921',
      doctorId: newApptDoc,
      doctorName: doc?.name || 'Dr. Helen Chen',
      clinicId: activeClinic.id,
      start: startISO,
      end: endISO,
      status: 'PENDING',
      treatmentDurationMinutes: newApptDuration,
      treatmentType: newApptType
    });

    setIsAddOpen(false);
    setSelectedAppt(created);
  };

  const triggerOptimize = () => {
    const shifted = runScheduleOptimizer();
    alert(shifted > 0 
      ? `AI Schedule Optimizer rearranged ${shifted} appointments to consolidate gaps!` 
      : 'All appointments are already optimized. No changes needed.'
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">Interactive Smart Calendar</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Monitor clinical slots and utilize the AI optimizer to minimize idle doctor times.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Quick Date Switcher */}
          <div className="flex items-center space-x-1 border border-border rounded-xl p-1 bg-card">
            <button 
              onClick={() => setSelectedDate('2026-07-06')} 
              className={`px-3 py-1.5 rounded-lg text-2xs font-extrabold transition-all cursor-pointer ${selectedDate === '2026-07-06' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
            >
              Mon Jul 6
            </button>
            <button 
              onClick={() => setSelectedDate('2026-07-07')} 
              className={`px-3 py-1.5 rounded-lg text-2xs font-extrabold transition-all cursor-pointer ${selectedDate === '2026-07-07' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
            >
              Tue Jul 7
            </button>
          </div>

          {/* AI Optimize button */}
          <button
            onClick={triggerOptimize}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
          >
            <Workflow className="mr-1.5 h-4 w-4 animate-spin-slow" />
            <span>AI Optimize Schedule</span>
          </button>

          {/* Add appointment */}
          <button
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-bold rounded-xl transition-all shadow-md cursor-pointer"
          >
            <Plus className="mr-1 h-4 w-4" />
            <span>New Appointment</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Filters & Grid & Sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Filter Panel - 3 Cols on desktop, 4 on tablet */}
        <div className="md:col-span-4 lg:col-span-3 space-y-4">
          
          {/* Doctor selector */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">Practitioners</h3>
            <div className="space-y-2">
              <button
                onClick={() => setSelectedDoctorId('all')}
                className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  selectedDoctorId === 'all' ? 'bg-primary/10 text-primary' : 'hover:bg-muted text-foreground'
                }`}
              >
                All Doctors
              </button>
              {doctors.filter(d => d.clinicId === activeClinic.id).map(doc => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoctorId(doc.id)}
                  className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition-colors flex items-center space-x-2.5 cursor-pointer ${
                    selectedDoctorId === doc.id ? 'bg-primary/10 text-primary' : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full inline-block" style={{ backgroundColor: doc.color }} />
                  <span>{doc.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Resources Status Indicator */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest flex items-center justify-between">
              <span>Rooms & Equipment</span>
              <span className="text-3xs bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded font-black">All Good</span>
            </h3>
            <div className="space-y-2 text-2xs font-semibold">
              <div className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                <span className="text-foreground">Consultation Room 1</span>
                <span className="text-emerald-500 font-extrabold">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                <span className="text-foreground">Pediatrics Room</span>
                <span className="text-emerald-500 font-extrabold">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                <span className="text-foreground">Orthopedics Suite</span>
                <span className="text-emerald-500 font-extrabold">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                <span className="text-foreground">Dental Chair 1</span>
                <span className="text-amber-500 font-extrabold">Reserved</span>
              </div>
            </div>
          </div>

        </div>

        {/* Center Grid: Hourly List View - 6 Cols on desktop, 8 on tablet */}
        <div className="md:col-span-8 lg:col-span-6 p-5 rounded-2xl bg-card border border-border space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="text-sm font-bold text-foreground">
              Schedules for {selectedDate === '2026-07-06' ? 'Monday, July 6' : 'Tuesday, July 7'}
            </span>
            <span className="text-xs text-muted-foreground">{filteredAppointments.length} Appointments</span>
          </div>

          {/* Slots list */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1 no-scrollbar">
            {hours.map(hour => {
              const appt = filteredAppointments.find(a => {
                const apptHour = new Date(a.start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: false});
                return apptHour === hour;
              });

              return (
                <div key={hour} className="grid grid-cols-12 gap-3 items-center">
                  {/* Left: Hour label */}
                  <div className="col-span-2 text-2xs font-extrabold text-muted-foreground">{hour}</div>
                  
                  {/* Right: Slot content */}
                  <div className="col-span-10">
                    {appt ? (
                      <button
                        onClick={() => setSelectedAppt(appt)}
                        className={`w-full p-3 rounded-xl border text-left flex items-start justify-between hover:shadow-md transition-all relative overflow-hidden cursor-pointer ${
                          appt.noShowProbability > 75 
                            ? 'border-red-500/30 bg-red-500/5 dark:bg-red-500/10' 
                            : 'border-border bg-card'
                        }`}
                      >
                        {/* Doctor color block highlight */}
                        <div 
                          className="absolute left-0 top-0 bottom-0 w-1.5" 
                          style={{ backgroundColor: getDoctorColor(appt.doctorId) }}
                        />

                        <div className="pl-2.5">
                          <h4 className="text-xs font-bold text-foreground flex items-center">
                            <span>{appt.patientName}</span>
                            {appt.travelCluster && (
                              <span className="ml-1 text-[8px] bg-indigo-500/10 text-indigo-500 px-1.5 py-0.2 rounded uppercase font-black tracking-wider">
                                Cluster
                              </span>
                            )}
                          </h4>
                          <p className="text-3xs text-muted-foreground mt-0.5">
                            {appt.treatmentType} • {appt.doctorName} ({appt.matchScore}% Match)
                          </p>
                        </div>

                        <div className="flex items-center space-x-2">
                          {/* AI Badge for risk */}
                          {appt.noShowProbability > 70 ? (
                            <div className="px-2 py-0.5 bg-red-500/25 border border-red-500/50 text-red-500 font-extrabold text-3xs rounded-full flex items-center space-x-0.5">
                              <AlertOctagon className="h-2.5 w-2.5" />
                              <span>{appt.noShowProbability}% No-Show</span>
                            </div>
                          ) : appt.noShowProbability < 15 ? (
                            <div className="px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 font-extrabold text-3xs rounded-full">
                              Safe
                            </div>
                          ) : null}

                          <span className={`px-2 py-0.5 rounded text-3xs font-extrabold ${getStatusBadge(appt.status)}`}>
                            {appt.status}
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="w-full py-2.5 border border-dashed border-border rounded-xl text-center text-3xs font-semibold text-muted-foreground/60 hover:border-primary hover:text-primary transition-all duration-150">
                        Empty Slot
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Sidebar: Details & Waitlist Drawer - 3 Cols on desktop, 12 on tablet */}
        <div className="md:col-span-12 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:space-y-4 lg:gap-0">
          
          {/* Selected Appointment Details Drawer */}
          {selectedAppt ? (
            <div className="p-5 rounded-2xl bg-card border border-border space-y-4 relative">
              <button 
                onClick={() => setSelectedAppt(null)} 
                className="absolute top-4 right-4 p-1 rounded-lg text-muted-foreground hover:bg-muted cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div>
                <h3 className="text-sm font-extrabold text-foreground">{selectedAppt.patientName}</h3>
                <p className="text-3xs text-muted-foreground">{selectedAppt.treatmentType}</p>
              </div>

              {/* AI Details Box */}
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-3xs font-bold text-muted-foreground uppercase flex items-center">
                    <Sparkles className="mr-1 h-3.5 w-3.5 text-primary" />
                    <span>AI Operational Profile</span>
                  </span>
                  <span className={`text-xs font-black ${selectedAppt.noShowProbability > 75 ? 'text-red-500' : 'text-emerald-500'}`}>
                    {selectedAppt.noShowProbability}% No-Show
                  </span>
                </div>

                <div className="text-3xs text-muted-foreground leading-relaxed space-y-1.5">
                  <div className="flex justify-between items-center text-foreground font-bold">
                    <span>Doctor Match Score:</span>
                    <span className="text-primary">{selectedAppt.matchScore}% Match</span>
                  </div>

                  {selectedAppt.travelCluster && (
                    <div className="p-1 px-2 rounded bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 text-4xs font-black uppercase text-center mt-1">
                      Travel Cluster Optimized (Lives 15+ mi away)
                    </div>
                  )}

                  <p className="font-semibold text-foreground pt-1">Risk Factors:</p>
                  {selectedAppt.predictionFactors.map((f, i) => (
                    <div key={i} className="flex items-center space-x-1">
                      <span className="h-1 w-1 rounded-full bg-primary shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Update Buttons */}
              <div className="space-y-2 pt-2 border-t border-border">
                <p className="text-3xs font-bold text-muted-foreground uppercase">Update Status</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => {
                      updateAppointmentStatus(selectedAppt.id, 'CONFIRMED');
                      setSelectedAppt({ ...selectedAppt, status: 'CONFIRMED' });
                    }}
                    className="flex-1 py-1.5 text-3xs font-extrabold rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => {
                      updateAppointmentStatus(selectedAppt.id, 'NOSHOW');
                      setSelectedAppt({ ...selectedAppt, status: 'NOSHOW' });
                    }}
                    className="flex-1 py-1.5 text-3xs font-extrabold rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 cursor-pointer"
                  >
                    No-Show
                  </button>
                  <button
                    onClick={() => {
                      updateAppointmentStatus(selectedAppt.id, 'CANCELLED');
                      setSelectedAppt(null);
                    }}
                    className="flex-1 py-1.5 text-3xs font-extrabold rounded-lg bg-muted hover:bg-muted/80 text-foreground border border-border cursor-pointer"
                  >
                    Cancel Slot
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-card border border-border text-center py-12 text-muted-foreground space-y-2">
              <Stethoscope className="h-8 w-8 mx-auto text-primary opacity-45" />
              <p className="text-xs font-bold">Select appointment to view AI prediction reasons & clinical logs</p>
            </div>
          )}

          {/* Waitlist Intelligence Auto-suggest panel */}
          <div className="p-5 rounded-2xl bg-card border border-border space-y-3">
            <h3 className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest flex items-center justify-between">
              <span>Waitlist Actions</span>
              <span className="h-2 w-2 rounded-full bg-amber-500" />
            </h3>
            
            <div className="space-y-3">
              {waitlist.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center">Waitlist is currently empty.</p>
              ) : (
                waitlist.map(w => (
                  <div key={w.id} className="p-3 rounded-xl bg-muted/40 border border-border space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-foreground">{w.patientName}</span>
                      <span className={`px-1.5 py-0.5 text-3xs font-black rounded ${
                        w.urgency === 'Critical' ? 'bg-red-500/15 text-red-500' : 'bg-yellow-500/15 text-yellow-500'
                      }`}>
                        {w.urgency}
                      </span>
                    </div>
                    <p className="text-3xs text-muted-foreground leading-snug">{w.reason}</p>
                    
                    {/* Fill slot recommendation if a cancelled slot matches */}
                    <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                      <span className="text-3xs font-semibold text-muted-foreground">{w.distanceMiles}mi away</span>
                      <button
                        onClick={() => {
                          // Find an open or pending appointment to fill, or grab first appt
                          const target = appointments.find(a => a.clinicId === activeClinic.id && a.status === 'PENDING');
                          if (target) {
                            assignWaitlistToSlot(target.id, w.id);
                            alert(`Auto-assigned ${w.patientName} to doctor slot at ${new Date(target.start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`);
                          } else {
                            alert('No suitable open/pending appointment found to assign. Try changing an appointment to cancelled first.');
                          }
                        }}
                        className="text-3xs font-extrabold text-primary hover:underline"
                      >
                        Match Auto-Slot
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Add Appointment Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-md p-6 animate-fade-in relative">
            <button 
              onClick={() => setIsAddOpen(false)} 
              className="absolute top-4 right-4 p-1 rounded-lg text-muted-foreground hover:bg-muted cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-lg font-bold mb-4">Book New Appointment</h3>
            
            <form onSubmit={handleAddAppointment} className="space-y-4">
              <div>
                <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Select Patient</label>
                <select
                  value={newApptPatient}
                  onChange={e => setNewApptPatient(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                >
                  <option value="pat-1">John Smith (History: 3 No-shows, 28 miles)</option>
                  <option value="pat-2">Sarah Connor (History: 0 No-shows, 3 miles)</option>
                  <option value="pat-8">Jane Austin (History: 0 No-shows, 2 miles)</option>
                </select>
              </div>

              <div>
                <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Assign Doctor</label>
                <select
                  value={newApptDoc}
                  onChange={e => setNewApptDoc(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                >
                  {doctors.filter(d => d.clinicId === activeClinic.id).map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Date</label>
                  <input
                    type="date"
                    value={newApptDate}
                    onChange={e => setNewApptDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Start Time</label>
                  <input
                    type="time"
                    value={newApptTime}
                    onChange={e => setNewApptTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Treatment Type</label>
                  <input
                    type="text"
                    value={newApptType}
                    onChange={e => setNewApptType(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                    placeholder="General Consultation"
                  />
                </div>
                <div>
                  <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Duration (Mins)</label>
                  <select
                    value={newApptDuration}
                    onChange={e => setNewApptDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                  >
                    <option value={30}>30 mins</option>
                    <option value={45}>45 mins</option>
                    <option value={60}>60 mins</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/95 text-xs transition-all cursor-pointer"
              >
                Schedule & Run AI Risk Check
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
