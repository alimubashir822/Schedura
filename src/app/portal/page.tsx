'use client';

import React, { useState } from 'react';
import { useSchedura } from '@/context/ScheduraContext';
import { 
  Activity, 
  Calendar, 
  Clock, 
  MessageSquare, 
  Mail, 
  Phone, 
  Send,
  Sparkles,
  CheckCircle,
  Plus,
  X,
  User,
  ArrowLeft,
  Users,
  Compass
} from 'lucide-react';
import Link from 'next/link';
import { Appointment } from '@/lib/mockData';

export default function PatientPortal() {
  const { 
    appointments, 
    doctors, 
    activeClinic, 
    addAppointment, 
    updateAppointmentStatus, 
    patients 
  } = useSchedura();

  // Mock logged-in patient as John Smith (pat-1)
  const currentPatient = patients.find(p => p.id === 'pat-1') || patients[0];

  // Filter appointments for this patient
  const myAppts = appointments.filter(
    a => a.patientId === currentPatient.id && a.status !== 'CANCELLED'
  );

  const [activeTab, setActiveTab] = useState<'appointments' | 'book' | 'settings' | 'recovery'>('appointments');
  
  // Booking Form State
  const [docId, setDocId] = useState('doc-1');
  const [apptDate, setApptDate] = useState('2026-07-06');
  const [apptTime, setApptTime] = useState('09:30');
  const [treatment, setTreatment] = useState('General Consultation');
  const [bookedAppt, setBookedAppt] = useState<Appointment | null>(null);
  
  // Family Scheduling addition
  const [isFamilyBook, setIsFamilyBook] = useState(false);
  const [selectedFamilyMember, setSelectedFamilyMember] = useState('pat-3'); // David Miller

  // Settings State
  const [notifChannel, setNotifChannel] = useState<'SMS' | 'Email' | 'WhatsApp' | 'Voice'>(
    currentPatient.preferredReminderChannel as any || 'SMS'
  );

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const doc = doctors.find(d => d.id === docId);
    const startISO = `${apptDate}T${apptTime}:00`;
    
    // Calculate end time (mock 30m duration)
    const [h, m] = apptTime.split(':').map(Number);
    let endMin = m + 30;
    let endHour = h;
    if (endMin >= 60) {
      endHour += 1;
      endMin -= 60;
    }
    const pad = (n: number) => n.toString().padStart(2, '0');
    const endISO = `${apptDate}T${pad(endHour)}:${pad(endMin)}:00`;

    const newAppt = addAppointment({
      patientId: currentPatient.id,
      patientName: currentPatient.name,
      patientPhone: currentPatient.phone,
      doctorId: docId,
      doctorName: doc?.name || 'Dr. Helen Chen',
      clinicId: activeClinic.id,
      start: startISO,
      end: endISO,
      status: 'PENDING',
      treatmentDurationMinutes: 30,
      treatmentType: treatment
    });

    if (isFamilyBook) {
      // Create back-to-back family appointment (30 mins later)
      const familyStartHour = endHour;
      const familyStartMin = endMin;
      let familyEndMin = familyStartMin + 30;
      let familyEndHour = familyStartHour;
      if (familyEndMin >= 60) {
        familyEndHour += 1;
        familyEndMin -= 60;
      }
      const fStartISO = `${apptDate}T${pad(familyStartHour)}:${pad(familyStartMin)}:00`;
      const fEndISO = `${apptDate}T${pad(familyEndHour)}:${pad(familyEndMin)}:00`;
      const familyPat = patients.find(p => p.id === selectedFamilyMember) || patients[0];

      addAppointment({
        patientId: familyPat.id,
        patientName: familyPat.name,
        patientPhone: familyPat.phone,
        doctorId: docId,
        doctorName: doc?.name || 'Dr. Helen Chen',
        clinicId: activeClinic.id,
        start: fStartISO,
        end: fEndISO,
        status: 'PENDING',
        treatmentDurationMinutes: 30,
        treatmentType: 'Family Back-to-Back Check-up'
      });
      alert(`AI Family Scheduler locked 2 back-to-back slots tomorrow: One for you at ${apptTime}, one for David Miller at ${pad(familyStartHour)}:${pad(familyStartMin)}.`);
    }

    setBookedAppt(newAppt);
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

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      
      {/* Patient Portal Header */}
      <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
        <div className="flex items-center space-x-2">
          <Link href="/" className="p-1 rounded-lg hover:bg-muted mr-2">
            <ArrowLeft className="h-4.5 w-4.5" />
          </Link>
          <Activity className="h-5 w-5 text-primary" />
          <span className="text-lg font-bold">Schedura Patient Portal</span>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-xs font-bold">{currentPatient.name}</p>
            <p className="text-3xs text-muted-foreground">Registered Patient</p>
          </div>
          <div className="h-9 w-9 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">
            {currentPatient.name.charAt(0)}
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-4xl mx-auto w-full p-6 flex-1 space-y-6">
        
        {/* Navigation tabs */}
        <div className="flex space-x-2 border-b border-border pb-2">
          <button
            onClick={() => { setActiveTab('appointments'); setBookedAppt(null); }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'appointments' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            My Appointments
          </button>
          <button
            onClick={() => setActiveTab('book')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'book' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            Request Booking
          </button>
          <button
            onClick={() => { setActiveTab('recovery'); setBookedAppt(null); }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'recovery' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            Recovery Journey
          </button>
          <button
            onClick={() => { setActiveTab('settings'); setBookedAppt(null); }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'settings' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            Notification Channels
          </button>
        </div>

        {/* Tab contents */}
        {activeTab === 'appointments' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold">Active & Past Bookings</h3>
            
            <div className="space-y-3">
              {myAppts.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground bg-card border border-border rounded-2xl">
                  <Calendar className="h-10 w-10 mx-auto text-primary opacity-45 mb-2" />
                  <p className="text-xs font-bold">You have no active appointments scheduled.</p>
                </div>
              ) : (
                myAppts.map(appt => (
                  <div key={appt.id} className="p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-foreground">{appt.doctorName}</span>
                        <span className={`px-2 py-0.5 rounded text-4xs font-black border ${getStatusBadge(appt.status)}`}>
                          {appt.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{appt.treatmentType}</p>
                      <div className="flex items-center space-x-4 text-3xs text-muted-foreground pt-1">
                        <span className="flex items-center">
                          <Calendar className="mr-1 h-3.5 w-3.5" />
                          {new Date(appt.start).toLocaleDateString([], {weekday: 'long', month:'short', day:'numeric'})}
                        </span>
                        <span className="flex items-center">
                          <Clock className="mr-1 h-3.5 w-3.5" />
                          {new Date(appt.start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>

                      {/* AI Visit Journey Tracker */}
                      <div className="pt-3 border-t border-border/50 mt-3 w-full">
                        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider flex items-center mb-1.5">
                          <Sparkles className="h-3.5 w-3.5 mr-1 text-primary" />
                          <span>AI Visit Journey Progress</span>
                        </p>
                        
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] font-bold">
                          {[
                            { label: 'Booked', active: true },
                            { label: 'Confirmed', active: appt.status === 'CONFIRMED' || appt.status === 'COMPLETED' },
                            { label: 'Checked In', active: appt.status === 'COMPLETED' },
                            { label: 'Treatment', active: appt.status === 'COMPLETED' },
                            { label: 'Payment', active: appt.status === 'COMPLETED' },
                            { label: 'Recall', active: appt.status === 'COMPLETED' }
                          ].map((step, idx) => (
                            <div key={idx} className="flex items-center space-x-1">
                              <span className={`h-1.5 w-1.5 rounded-full ${step.active ? 'bg-emerald-500' : 'bg-muted'}`} />
                              <span className={step.active ? 'text-foreground' : 'text-muted-foreground/60'}>{step.label}</span>
                              {idx < 5 && <span className="text-muted-foreground/45 pl-1">→</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions for patient */}
                    {appt.status === 'PENDING' && (
                      <div className="flex items-center gap-1.5 self-start sm:self-center shrink-0">
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'CONFIRMED')}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/25 cursor-pointer"
                        >
                          Confirm Attendance
                        </button>
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'CANCELLED')}
                          className="px-3 py-1.5 text-xs font-bold rounded-lg bg-muted border border-border text-foreground hover:bg-muted/80 cursor-pointer"
                        >
                          Cancel Slot
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'book' && (
          <div className="p-6 bg-card border border-border rounded-2xl space-y-4">
            <h3 className="text-sm font-bold">Request a Clinical Consultation Slot</h3>
            
            {bookedAppt ? (
              <div className="py-8 text-center space-y-3">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-full inline-block">
                  <CheckCircle className="h-10 w-10" />
                </div>
                <h4 className="font-bold text-foreground">Appointment Request Submitted!</h4>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Your request has been routed to the smart calendar. Our AI calculated a safe attendance profile based on your preferences.
                </p>
                <button
                  onClick={() => setBookedAppt(null)}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-bold cursor-pointer"
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookAppointment} className="space-y-4">
                <div>
                  <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Select Practitioner</label>
                  <select
                    value={docId}
                    onChange={e => setDocId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                  >
                    {doctors.filter(d => d.clinicId === activeClinic.id).map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Preferred Date</label>
                    <input
                      type="date"
                      value={apptDate}
                      onChange={e => setApptDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Preferred Time</label>
                    <input
                      type="time"
                      value={apptTime}
                      onChange={e => setApptTime(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-background border border-border focus:outline-none"
                    />
                  </div>
                </div>

                {/* Family Scheduling Checkmark */}
                <div className="p-3 bg-muted/40 rounded-xl border border-border space-y-3">
                  <div className="flex items-center space-x-2.5">
                    <input
                      type="checkbox"
                      id="familyBook"
                      checked={isFamilyBook}
                      onChange={e => setIsFamilyBook(e.target.checked)}
                      className="rounded border-border focus:ring-primary text-primary h-4 w-4"
                    />
                    <label htmlFor="familyBook" className="text-xs font-bold text-foreground cursor-pointer flex items-center">
                      <Users className="mr-1 h-4 w-4 text-primary" />
                      <span>AI Family Scheduling: Book joint back-to-back slots?</span>
                    </label>
                  </div>
                  {isFamilyBook && (
                    <div className="animate-fade-in pl-6">
                      <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Select Family Member</label>
                      <select
                        value={selectedFamilyMember}
                        onChange={e => setSelectedFamilyMember(e.target.value)}
                        className="px-2 py-1 bg-background border border-border text-2xs rounded focus:outline-none"
                      >
                        <option value="pat-3">David Miller (Son)</option>
                      </select>
                      <p className="text-[10px] text-muted-foreground mt-1">AI will secure a back-to-back appointment with the same doctor to save travel.</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-3xs font-bold text-muted-foreground uppercase mb-1">Consultation / Treatment Need</label>
                  <input
                    type="text"
                    required
                    value={treatment}
                    onChange={e => setTreatment(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-lg bg-background border border-border focus:outline-none"
                    placeholder="e.g. Heart medication check-up, cleaning"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/95 text-xs transition-all shadow-md cursor-pointer"
                >
                  Schedule Appointment
                </button>
              </form>
            )}
          </div>
        )}

        {/* Recovery Journey Tab */}
        {activeTab === 'recovery' && (
          <div className="p-6 bg-card border border-border rounded-2xl space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-border">
              <Compass className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-bold">AI Clinical Recovery Journey Timeline</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Based on your clinical record for Cardiology treatment, Schedura AI has automatically mapped and reserved follow-up milestones to ensure compliance and treatment success.
            </p>

            <div className="pt-4 space-y-6 relative pl-4 border-l-2 border-primary/20 text-xs">
              <div className="relative">
                <div className="absolute -left-[22px] top-0.5 h-4 w-4 bg-emerald-500 border-4 border-card rounded-full" />
                <span className="font-extrabold text-foreground flex items-center">
                  <span>Consultation</span>
                  <span className="ml-2 text-4xs bg-emerald-500/10 text-emerald-500 px-1 rounded uppercase font-black">Completed</span>
                </span>
                <p className="text-3xs text-muted-foreground mt-0.5">Initial diagnosis by Dr. Helen Chen. Action: Prescribed medication.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[22px] top-0.5 h-4 w-4 bg-primary border-4 border-card rounded-full" />
                <span className="font-extrabold text-foreground flex items-center">
                  <span>Implant Review & EKG Sync</span>
                  <span className="ml-2 text-4xs bg-primary/10 text-primary px-1 rounded uppercase font-black">Scheduled Tomorrow</span>
                </span>
                <p className="text-3xs text-muted-foreground mt-0.5">Check pulse rates. Slot locked: July 6 at 9:30 AM.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[22px] top-0.5 h-4 w-4 bg-muted border-4 border-card rounded-full" />
                <span className="font-extrabold text-muted-foreground">Medication Review (30-Day Check)</span>
                <p className="text-3xs text-muted-foreground mt-0.5">Automatic alert will be dispatched on August 6 to lock a morning slot.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[22px] top-0.5 h-4 w-4 bg-muted border-4 border-card rounded-full" />
                <span className="font-extrabold text-muted-foreground">Preventative Hygiene Clean (6-Month Recall)</span>
                <p className="text-3xs text-muted-foreground mt-0.5">Planned for January 2027. Auto-re-engages on WhatsApp channels.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="p-6 bg-card border border-border rounded-2xl space-y-4">
            <h3 className="text-sm font-bold">Configure Notification Preferences</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Schedura AI optimizes clinic outreach based on your response channels. Choose which medium you prefer to receive appointment logs and quick check-in templates on.
            </p>

            <div className="space-y-3 pt-2">
              {[
                { name: 'SMS', icon: <Send className="h-4.5 w-4.5 text-primary" />, desc: 'Simple text confirmation templates.' },
                { name: 'WhatsApp', icon: <MessageSquare className="h-4.5 w-4.5 text-emerald-500" />, desc: 'Rich messages with one-click confirm buttons.' },
                { name: 'Email', icon: <Mail className="h-4.5 w-4.5 text-indigo-500" />, desc: 'EHR summaries and maps.' },
                { name: 'Voice', icon: <Phone className="h-4.5 w-4.5 text-sky-500" />, desc: 'Automated interactive voice confirmations.' }
              ].map(chan => (
                <button
                  key={chan.name}
                  onClick={() => {
                    setNotifChannel(chan.name as any);
                    alert(`Reminders route updated. Schedura will prioritize ${chan.name} channels!`);
                  }}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    notifChannel === chan.name 
                      ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                      : 'border-border bg-background hover:bg-muted/40'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-card border border-border">
                      {chan.icon}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-foreground">{chan.name} Alerts</span>
                      <p className="text-3xs text-muted-foreground mt-0.5">{chan.desc}</p>
                    </div>
                  </div>
                  {notifChannel === chan.name && (
                    <span className="h-4.5 w-4.5 bg-primary/10 border border-primary/20 text-primary rounded-full flex items-center justify-center font-black text-2xs">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
