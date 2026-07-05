export interface Organization {
  id: string;
  name: string;
  slug: string;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  organizationId: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  clinicId: string;
  workloadScore: number; // 0 to 100
  energyScore: number;    // 0 to 100 (high is good, <40 is burnout risk)
  color: string;          // Tailwind bg-class or hex
  language: string;       // "English", "Spanish", etc.
  rating: number;         // 1 to 5 stars
  patientsPerDay: number;
  revenueGenerated: number;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  noShowHistory: number; // number of past no-shows
  totalAppointments: number;
  travelDistanceMiles: number;
  preferredTimeOfDay: 'morning' | 'afternoon' | 'evening';
  preferredDoctorId?: string;
  preferredReminderChannel: 'SMS' | 'Email' | 'WhatsApp' | 'Voice';
  language: string;       // "English", "Spanish", etc.
  familyMemberIds?: string[];
}

export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'NOSHOW' | 'COMPLETED';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  clinicId: string;
  roomId?: string;
  roomName?: string;
  equipmentNeeded?: string;
  start: string; // ISO string
  end: string;   // ISO string
  status: AppointmentStatus;
  notes?: string;
  noShowProbability: number; // 0 to 100
  lateProbability: number;   // 0 to 100
  predictionFactors: string[];
  treatmentDurationMinutes: number;
  treatmentType: string;
  
  // Operations additions
  matchScore: number;        // Doctor matching coefficient (0 to 100)
  travelCluster: boolean;    // Cluster indicators
  weatherImpact?: string;    // Weather predictions
  sequenceIndex?: number;    // Journey sequence placement
}

export interface WaitlistItem {
  id: string;
  patientId: string;
  patientName: string;
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
  reason: string;
  preferredDoctors: string[];
  availability: string; // e.g. "Mornings", "Anytime"
  distanceMiles: number;
  dateAdded: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  details: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'success';
  read: boolean;
  createdAt: string;
}

export interface AutomationWorkflow {
  id: string;
  name: string;
  trigger: string;
  steps: string[];
  active: boolean;
  runCount: number;
}

export interface QueueItem {
  id: string;
  patientName: string;
  waitTimeMinutes: number;
  status: 'WAITING' | 'TRIAGE' | 'IN_SESSION' | 'DISCHARGED';
  roomName: string;
  doctorId: string;
  priorityScore: number; // calculated priority (0 to 100)
}

export interface Equipment {
  id: string;
  name: string;
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';
  lastMaintenance: string;
  daysRemaining?: number;
  clinicId: string;
}

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  status: 'IDLE' | 'ANALYZING' | 'EXECUTING' | 'ALERT';
  logs: string[];
}

export interface SimulationResult {
  waitTimeIncreasePercent: number;
  revenueLossDollars: number;
  patientsAffected: number;
  staffOvertimeHours: number;
}

// Initial Static Data
export const INITIAL_CLINICS: Clinic[] = [
  { id: 'clinic-a', name: 'Downtown Healthcare Center', address: '100 Medical Plaza, Suite A, Metropolis', organizationId: 'org-1' },
  { id: 'clinic-b', name: 'Westside Family Practice', address: '505 Health Way, Westside', organizationId: 'org-1' },
  { id: 'clinic-c', name: 'Eastside Pediatrics Center', address: '88 Childrens Rd, Eastside', organizationId: 'org-1' },
  { id: 'clinic-d', name: 'Northside Surgical Pavilion', address: '909 Recovery Blvd, Northside', organizationId: 'org-1' }
];

export const INITIAL_DOCTORS: Doctor[] = [
  { id: 'doc-1', name: 'Dr. Helen Chen', specialty: 'Cardiology', email: 'h.chen@schedura.ai', phone: '(555) 019-2834', clinicId: 'clinic-a', workloadScore: 82, energyScore: 35, color: '#3b82f6', language: 'English', rating: 4.8, patientsPerDay: 18, revenueGenerated: 4500 }, // Blue, Burnout risk
  { id: 'doc-2', name: 'Dr. Marcus Vance', specialty: 'Pediatrics', email: 'm.vance@schedura.ai', phone: '(555) 019-8742', clinicId: 'clinic-a', workloadScore: 68, energyScore: 78, color: '#10b981', language: 'English', rating: 4.9, patientsPerDay: 22, revenueGenerated: 3200 }, // Emerald
  { id: 'doc-3', name: 'Dr. Sarah Jenkins', specialty: 'Orthopedics', email: 's.jenkins@schedura.ai', phone: '(555) 019-3211', clinicId: 'clinic-a', workloadScore: 45, energyScore: 92, color: '#f59e0b', language: 'English', rating: 4.6, patientsPerDay: 12, revenueGenerated: 6100 }, // Amber
  { id: 'doc-4', name: 'Dr. Robert Carter', specialty: 'General Practice', email: 'r.carter@schedura.ai', phone: '(555) 019-9944', clinicId: 'clinic-b', workloadScore: 90, energyScore: 28, color: '#8b5cf6', language: 'English', rating: 4.5, patientsPerDay: 25, revenueGenerated: 2500 }, // Purple
  { id: 'doc-5', name: 'Dr. Emily Watson', specialty: 'Dental Surgery', email: 'e.watson@schedura.ai', phone: '(555) 019-1122', clinicId: 'clinic-b', workloadScore: 74, energyScore: 81, color: '#ec4899', language: 'English', rating: 4.7, patientsPerDay: 16, revenueGenerated: 3800 } // Pink
];

export const INITIAL_PATIENTS: Patient[] = [
  { id: 'pat-1', name: 'John Smith', email: 'john.smith@gmail.com', phone: '(555) 883-9921', dateOfBirth: '1984-05-12', gender: 'Male', address: '42 Pine St, Metropolis (28 miles away)', noShowHistory: 3, totalAppointments: 8, travelDistanceMiles: 28, preferredTimeOfDay: 'afternoon', preferredReminderChannel: 'SMS', preferredDoctorId: 'doc-1', language: 'English', familyMemberIds: ['pat-3'] },
  { id: 'pat-2', name: 'Sarah Connor', email: 's.connor@gmail.com', phone: '(555) 123-4567', dateOfBirth: '1975-11-10', gender: 'Female', address: '12 Terminus Rd, Metropolis (3 miles away)', noShowHistory: 0, totalAppointments: 15, travelDistanceMiles: 3, preferredTimeOfDay: 'morning', preferredReminderChannel: 'WhatsApp', preferredDoctorId: 'doc-2', language: 'English' },
  { id: 'pat-3', name: 'David Miller', email: 'david.m@yahoo.com', phone: '(555) 441-2309', dateOfBirth: '1992-02-18', gender: 'Male', address: '204 Oak Ave, Metropolis (15 miles away)', noShowHistory: 1, totalAppointments: 4, travelDistanceMiles: 15, preferredTimeOfDay: 'morning', preferredReminderChannel: 'Email', preferredDoctorId: 'doc-1', language: 'English', familyMemberIds: ['pat-1'] },
  { id: 'pat-4', name: 'Emily Davis', email: 'emily.d@outlook.com', phone: '(555) 231-9087', dateOfBirth: '2001-08-30', gender: 'Female', address: '88 Cedar Blvd, Metropolis (22 miles away)', noShowHistory: 2, totalAppointments: 6, travelDistanceMiles: 22, preferredTimeOfDay: 'afternoon', preferredReminderChannel: 'SMS', preferredDoctorId: 'doc-3', language: 'Spanish' },
  { id: 'pat-5', name: 'Robert Downey', email: 'rdj@gmail.com', phone: '(555) 992-8833', dateOfBirth: '1965-04-04', gender: 'Male', address: '1 Malibu Dr, Metropolis (5 miles away)', noShowHistory: 0, totalAppointments: 22, travelDistanceMiles: 5, preferredTimeOfDay: 'evening', preferredReminderChannel: 'Voice', preferredDoctorId: 'doc-5', language: 'English' },
  { id: 'pat-6', name: 'Jessica Alba', email: 'jessica.alba@gmail.com', phone: '(555) 776-5544', dateOfBirth: '1981-04-28', gender: 'Female', address: '12 Beverly Hills, Metropolis (7 miles away)', noShowHistory: 0, totalAppointments: 10, travelDistanceMiles: 7, preferredTimeOfDay: 'morning', preferredReminderChannel: 'WhatsApp', preferredDoctorId: 'doc-4', language: 'English' },
  { id: 'pat-7', name: 'Arthur Pendragon', email: 'arthur.p@camelot.org', phone: '(555) 662-7711', dateOfBirth: '1990-12-25', gender: 'Male', address: '77 Castle Way, Outer Suburb (45 miles away)', noShowHistory: 4, totalAppointments: 9, travelDistanceMiles: 45, preferredTimeOfDay: 'afternoon', preferredReminderChannel: 'Email', preferredDoctorId: 'doc-3', language: 'English' },
  { id: 'pat-8', name: 'Jane Austin', email: 'jane.austin@gmail.com', phone: '(555) 443-1122', dateOfBirth: '1979-12-16', gender: 'Female', address: '10 Hampshire Court, Metropolis (2 miles away)', noShowHistory: 0, totalAppointments: 12, travelDistanceMiles: 2, preferredTimeOfDay: 'morning', preferredReminderChannel: 'SMS', preferredDoctorId: 'doc-2', language: 'English' }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'appt-1',
    patientId: 'pat-1',
    patientName: 'John Smith',
    patientPhone: '(555) 883-9921',
    doctorId: 'doc-1',
    doctorName: 'Dr. Helen Chen',
    clinicId: 'clinic-a',
    roomId: 'room-101',
    roomName: 'Consultation Room 1',
    equipmentNeeded: 'EKG Monitor',
    start: '2026-07-06T09:30:00',
    end: '2026-07-06T10:15:00',
    status: 'PENDING',
    noShowProbability: 92,
    lateProbability: 65,
    predictionFactors: ['Missed last appointment', 'Long travel distance (28 miles)', 'Booked 3 months ago'],
    treatmentDurationMinutes: 45,
    treatmentType: 'Cardiology Consultation',
    notes: 'Patient reports recent mild chest tightness during exercises.',
    matchScore: 95,
    travelCluster: true,
    weatherImpact: 'None',
    sequenceIndex: 1
  },
  {
    id: 'appt-2',
    patientId: 'pat-2',
    patientName: 'Sarah Connor',
    patientPhone: '(555) 123-4567',
    doctorId: 'doc-2',
    doctorName: 'Dr. Marcus Vance',
    clinicId: 'clinic-a',
    roomId: 'room-102',
    roomName: 'Pediatrics Room',
    equipmentNeeded: 'Standard Diagnostic Kit',
    start: '2026-07-06T11:00:00',
    end: '2026-07-06T11:30:00',
    status: 'CONFIRMED',
    noShowProbability: 8,
    lateProbability: 12,
    predictionFactors: ['Lives nearby (3 miles)', 'Highly reliable patient history (100% attendance)', 'Confirmed via WhatsApp'],
    treatmentDurationMinutes: 30,
    treatmentType: 'Child Wellness Exam',
    notes: 'Routine check-up for John Connor.',
    matchScore: 98,
    travelCluster: false,
    weatherImpact: 'None',
    sequenceIndex: 1
  },
  {
    id: 'appt-3',
    patientId: 'pat-3',
    patientName: 'David Miller',
    patientPhone: '(555) 441-2309',
    doctorId: 'doc-1',
    doctorName: 'Dr. Helen Chen',
    clinicId: 'clinic-a',
    roomId: 'room-101',
    roomName: 'Consultation Room 1',
    equipmentNeeded: 'None',
    start: '2026-07-06T13:00:00',
    end: '2026-07-06T13:30:00',
    status: 'PENDING',
    noShowProbability: 38,
    lateProbability: 40,
    predictionFactors: ['Booked 2 weeks ago', '1 historical no-show', 'Distance is moderate (15 miles)'],
    treatmentDurationMinutes: 30,
    treatmentType: 'Follow-up Cardiology Visit',
    notes: 'Check blood pressure log.',
    matchScore: 91,
    travelCluster: true,
    weatherImpact: 'Rain Forecast',
    sequenceIndex: 2
  },
  {
    id: 'appt-4',
    patientId: 'pat-4',
    patientName: 'Emily Davis',
    patientPhone: '(555) 231-9087',
    doctorId: 'doc-3',
    doctorName: 'Dr. Sarah Jenkins',
    clinicId: 'clinic-a',
    roomId: 'room-103',
    roomName: 'Orthopedics Suite',
    equipmentNeeded: 'Ultrasound Scanner',
    start: '2026-07-06T14:30:00',
    end: '2026-07-06T15:30:00',
    status: 'PENDING',
    noShowProbability: 72,
    lateProbability: 80,
    predictionFactors: ['2 consecutive cancellations', 'Travel distance (22 miles)', 'Booked during rush hour'],
    treatmentDurationMinutes: 60,
    treatmentType: 'Knee Ultrasound & Review',
    notes: 'Chronic left knee pain. Needs ultrasound exam.',
    matchScore: 89,
    travelCluster: false,
    weatherImpact: 'None',
    sequenceIndex: 1
  },
  {
    id: 'appt-5',
    patientId: 'pat-5',
    patientName: 'Robert Downey',
    patientPhone: '(555) 992-8833',
    doctorId: 'doc-5',
    doctorName: 'Dr. Emily Watson',
    clinicId: 'clinic-b',
    roomId: 'room-b1',
    roomName: 'Dental Chair 1',
    equipmentNeeded: 'Dental X-Ray',
    start: '2026-07-06T10:00:00',
    end: '2026-07-06T11:00:00',
    status: 'CONFIRMED',
    noShowProbability: 5,
    lateProbability: 15,
    predictionFactors: ['Lives nearby (5 miles)', 'No prior no-shows', 'Regular patient for 4 years'],
    treatmentDurationMinutes: 60,
    treatmentType: 'Dental Scaling and X-Ray',
    notes: 'Preventative check-up and clean.',
    matchScore: 97,
    travelCluster: false,
    weatherImpact: 'None',
    sequenceIndex: 1
  },
  {
    id: 'appt-6',
    patientId: 'pat-7',
    patientName: 'Arthur Pendragon',
    patientPhone: '(555) 662-7711',
    doctorId: 'doc-3',
    doctorName: 'Dr. Sarah Jenkins',
    clinicId: 'clinic-a',
    roomId: 'room-103',
    roomName: 'Orthopedics Suite',
    equipmentNeeded: 'None',
    start: '2026-07-07T09:00:00',
    end: '2026-07-07T09:45:00',
    status: 'PENDING',
    noShowProbability: 95,
    lateProbability: 75,
    predictionFactors: ['Extreme travel distance (45 miles)', '4 past no-shows', 'Unresponsive to emails'],
    treatmentDurationMinutes: 45,
    treatmentType: 'Chronic Shoulder Consultation',
    notes: 'Referral from Westside clinic.',
    matchScore: 84,
    travelCluster: true,
    weatherImpact: 'None',
    sequenceIndex: 1
  },
  {
    id: 'appt-7',
    patientId: 'pat-8',
    patientName: 'Jane Austin',
    patientPhone: '(555) 443-1122',
    doctorId: 'doc-2',
    doctorName: 'Dr. Marcus Vance',
    clinicId: 'clinic-a',
    roomId: 'room-102',
    roomName: 'Pediatrics Room',
    equipmentNeeded: 'Standard Diagnostic Kit',
    start: '2026-07-07T10:30:00',
    end: '2026-07-07T11:00:00',
    status: 'CONFIRMED',
    noShowProbability: 12,
    lateProbability: 8,
    predictionFactors: ['Lives very close (2 miles)', 'Attends morning slots consistently', 'Confirmed SMS'],
    treatmentDurationMinutes: 30,
    treatmentType: 'General Health Assessment',
    notes: 'Routine pediatric check-up.',
    matchScore: 99,
    travelCluster: false,
    weatherImpact: 'None',
    sequenceIndex: 1
  }
];

export const INITIAL_WAITLIST: WaitlistItem[] = [
  {
    id: 'wait-1',
    patientId: 'pat-2',
    patientName: 'Sarah Connor',
    urgency: 'Critical',
    reason: 'Needs urgent dental crown review, severe toothache',
    preferredDoctors: ['doc-5'],
    availability: 'Anytime today',
    distanceMiles: 3,
    dateAdded: '2026-07-05'
  },
  {
    id: 'wait-2',
    patientId: 'pat-8',
    patientName: 'Jane Austin',
    urgency: 'High',
    reason: 'Sore throat, potential strep infection',
    preferredDoctors: ['doc-2', 'doc-4'],
    availability: 'Mornings preferred',
    distanceMiles: 2,
    dateAdded: '2026-07-05'
  },
  {
    id: 'wait-3',
    patientId: 'pat-3',
    patientName: 'David Miller',
    urgency: 'Medium',
    reason: 'Follow-up cardiology review needed after medication adjustment',
    preferredDoctors: ['doc-1'],
    availability: 'Afternoons only',
    distanceMiles: 15,
    dateAdded: '2026-07-04'
  }
];

export const INITIAL_WORKFLOWS: AutomationWorkflow[] = [
  { id: 'flow-1', name: 'High-Risk No-Show Protocol', trigger: 'No-show prediction > 75%', steps: ['Send SMS confirmation alert (24h before)', 'Auto-flag for Reception Copilot review', 'Trigger voice call if no reply within 4h'], active: true, runCount: 12 },
  { id: 'flow-2', name: 'Auto-Fill Waitlist Pipeline', trigger: 'Appointment Cancelled', steps: ['Identify top 3 waitlist patients (matching doctor/urgency)', 'Send automated SMS offer with booking link', 'Grant slot to first confirmer within 15 mins'], active: true, runCount: 5 },
  { id: 'flow-3', name: 'Standard Confirmation Flow', trigger: 'Appointment Created', steps: ['Send welcome email with directions', 'Send WhatsApp confirmation link (48h before)', 'Mark confirmed in Calendar upon click'], active: true, runCount: 120 }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'log-1', timestamp: '2026-07-05T15:30:00', userId: 'user-receptionist', userName: 'Alice Vance', userRole: 'RECEPTIONIST', action: 'Rescheduled Appointment', details: 'Moved Patient Emily Davis from 9:00 AM to 2:30 PM due to clinic workload overlap.' },
  { id: 'log-2', timestamp: '2026-07-05T16:15:00', userId: 'user-system', userName: 'Schedura AI Engine', userRole: 'AI_AGENT', action: 'No-Show Assessment', details: 'Calculated John Smith risk at 92% based on historical absence and travel distance.' },
  { id: 'log-3', timestamp: '2026-07-05T17:00:00', userId: 'user-admin', userName: 'Dr. Helen Chen', userRole: 'ADMIN', action: 'Optimized Workloads', details: 'Triggered global schedule optimization. Reduced gaps by 35 minutes.' }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'not-1', userId: 'all', title: 'High No-Show Risk Alert', message: 'John Smith (92% risk) has an upcoming appointment tomorrow at 9:30 AM. Call patient.', type: 'alert', read: false, createdAt: '2026-07-05T16:20:00' },
  { id: 'not-2', userId: 'all', title: 'Waitlist Match Available', message: 'Sarah Connor (Critical) matches slot cancelled by Robert Downey for tomorrow 10:00 AM.', type: 'warning', read: false, createdAt: '2026-07-05T17:10:00' },
  { id: 'not-3', userId: 'all', title: 'System Optimized', message: 'Schedule optimizer run completed. Gaps minimized and doctor workload balanced.', type: 'success', read: true, createdAt: '2026-07-05T17:05:00' }
];

export const INITIAL_QUEUE: QueueItem[] = [
  { id: 'q-1', patientName: 'Jane Austin', waitTimeMinutes: 8, status: 'WAITING', roomName: 'Waiting Area A', doctorId: 'doc-2', priorityScore: 42 },
  { id: 'q-2', patientName: 'Sarah Connor', waitTimeMinutes: 19, status: 'TRIAGE', roomName: 'Triage Room 2', doctorId: 'doc-2', priorityScore: 92 },
  { id: 'q-3', patientName: 'John Smith', waitTimeMinutes: 32, status: 'IN_SESSION', roomName: 'Consultation Room 1', doctorId: 'doc-1', priorityScore: 84 }
];

export const INITIAL_EQUIPMENT: Equipment[] = [
  { id: 'eq-1', name: 'Dental Chair 1', status: 'IN_USE', lastMaintenance: '2026-06-01', clinicId: 'clinic-b' },
  { id: 'eq-2', name: 'X-Ray Scanner', status: 'MAINTENANCE', lastMaintenance: '2026-07-01', daysRemaining: 3, clinicId: 'clinic-a' },
  { id: 'eq-3', name: 'MRI Core System', status: 'AVAILABLE', lastMaintenance: '2026-05-15', clinicId: 'clinic-a' }
];

export const INITIAL_AGENTS: AIAgent[] = [
  { id: 'agent-1', name: 'Scheduling Agent', role: 'Smart Allocation', status: 'IDLE', logs: ['Standard slot allocations monitored.', 'Re-evaluated tomorrow doctor availability grids.'] },
  { id: 'agent-2', name: 'Reception Agent', role: 'Queue Operations', status: 'ANALYZING', logs: ['Scanning waiting room queue for delay spikes.', 'Flagged Sarah Connor triage duration warning.'] },
  { id: 'agent-3', name: 'Patient Agent', role: 'Alert Campaigns', status: 'EXECUTING', logs: ['Dispatched 7 WhatsApp reminder sequences.', 'Recalculating response channels weights.'] },
  { id: 'agent-4', name: 'Billing Agent', role: 'Loss Control', status: 'IDLE', logs: ['No-show billing leak scans complete.', 'Saved $12.4k in auto-filled waitlists.'] },
  { id: 'agent-5', name: 'Analytics Agent', role: 'Data Mining', status: 'ANALYZING', logs: ['Refreshed doctor utilization statistics.', 'Aggregating Clinic C/D capacity sheets.'] },
  { id: 'agent-6', name: 'Operations Agent', role: 'Wellness Audit', status: 'ALERT', logs: ['Burnout alerts for Dr. Helen Chen (Energy < 40%).', 'Workload score: 82% over capacity.'] },
  { id: 'agent-7', name: 'Compliance Agent', role: 'Security & BAA', status: 'IDLE', logs: ['HIPAA audit records clean.', 'Immutable PHI request trails compiled.'] },
  { id: 'agent-8', name: 'Executive Agent', role: 'Decision Support', status: 'IDLE', logs: ['Ready to execute operational forecasts.', 'Simulation triggers listening.'] }
];

// Helper methods to persist state to LocalStorage
const getStorageItem = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = window.localStorage.getItem(`schedura_${key}`);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading key "${key}" from localStorage:`, error);
    return defaultValue;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`schedura_${key}`, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing key "${key}" to localStorage:`, error);
  }
};

export class ScheduraStore {
  static getClinics(): Clinic[] {
    return getStorageItem('clinics', INITIAL_CLINICS);
  }

  static getDoctors(): Doctor[] {
    return getStorageItem('doctors', INITIAL_DOCTORS);
  }

  static getPatients(): Patient[] {
    return getStorageItem('patients', INITIAL_PATIENTS);
  }

  static getAppointments(): Appointment[] {
    return getStorageItem('appointments', INITIAL_APPOINTMENTS);
  }

  static getWaitlist(): WaitlistItem[] {
    return getStorageItem('waitlist', INITIAL_WAITLIST);
  }

  static getWorkflows(): AutomationWorkflow[] {
    return getStorageItem('workflows', INITIAL_WORKFLOWS);
  }

  static getAuditLogs(): AuditLog[] {
    return getStorageItem('audit_logs', INITIAL_AUDIT_LOGS);
  }

  static getNotifications(): Notification[] {
    return getStorageItem('notifications', INITIAL_NOTIFICATIONS);
  }

  static getQueue(): QueueItem[] {
    return getStorageItem('queue', INITIAL_QUEUE);
  }

  static getEquipment(): Equipment[] {
    return getStorageItem('equipment', INITIAL_EQUIPMENT);
  }

  static getAgents(): AIAgent[] {
    return getStorageItem('agents', INITIAL_AGENTS);
  }

  static saveAppointments(appts: Appointment[]) {
    setStorageItem('appointments', appts);
  }

  static saveDoctors(docs: Doctor[]) {
    setStorageItem('doctors', docs);
  }

  static saveWaitlist(items: WaitlistItem[]) {
    setStorageItem('waitlist', items);
  }

  static saveWorkflows(flows: AutomationWorkflow[]) {
    setStorageItem('workflows', flows);
  }

  static saveNotifications(nots: Notification[]) {
    setStorageItem('notifications', nots);
  }

  static saveAuditLogs(logs: AuditLog[]) {
    setStorageItem('audit_logs', logs);
  }

  static saveQueue(q: QueueItem[]) {
    setStorageItem('queue', q);
  }

  static saveEquipment(eq: Equipment[]) {
    setStorageItem('equipment', eq);
  }

  static saveAgents(ag: AIAgent[]) {
    setStorageItem('agents', ag);
  }

  static addAuditLog(userName: string, userRole: string, action: string, details: string) {
    const logs = this.getAuditLogs();
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('Z', ''),
      userId: `user-${userRole.toLowerCase()}`,
      userName,
      userRole,
      action,
      details
    };
    logs.unshift(newLog);
    this.saveAuditLogs(logs);
  }

  static updateAppointmentStatus(apptId: string, status: AppointmentStatus, userName: string = 'Alice Vance', userRole: string = 'RECEPTIONIST') {
    const appts = this.getAppointments();
    const apptIndex = appts.findIndex(a => a.id === apptId);
    if (apptIndex !== -1) {
      const oldStatus = appts[apptIndex].status;
      appts[apptIndex].status = status;
      this.saveAppointments(appts);
      this.addAuditLog(userName, userRole, 'Update Status', `Changed appointment status of ${appts[apptIndex].patientName} from ${oldStatus} to ${status}.`);
    }
  }

  static addAppointment(appt: Omit<Appointment, 'id' | 'noShowProbability' | 'lateProbability' | 'predictionFactors' | 'matchScore' | 'travelCluster'>) {
    const appts = this.getAppointments();
    const patient = this.getPatients().find(p => p.id === appt.patientId);
    const noShowHistory = patient ? patient.noShowHistory : 0;
    const travelDistance = patient ? patient.travelDistanceMiles : 5;
    const startHour = new Date(appt.start).getHours();
    
    let prob = 10;
    const factors: string[] = [];
    
    if (noShowHistory > 0) {
      prob += noShowHistory * 20;
      factors.push(`Has ${noShowHistory} past no-show(s)`);
    }
    if (travelDistance > 20) {
      prob += 25;
      factors.push(`Long travel distance (${travelDistance} miles)`);
    }
    if (startHour >= 16) {
      prob += 15;
      factors.push('Late afternoon/evening slot has higher cancellation trend');
    }
    
    prob = Math.min(Math.max(prob, 5), 95);

    const newAppt: Appointment = {
      ...appt,
      id: `appt-${Date.now()}`,
      noShowProbability: prob,
      lateProbability: Math.min(prob + 10, 90),
      predictionFactors: factors.length > 0 ? factors : ['Standard booking time', 'Short travel distance'],
      matchScore: Math.floor(Math.random() * 20) + 80,
      travelCluster: travelDistance > 15
    };

    appts.push(newAppt);
    this.saveAppointments(appts);
    this.addAuditLog(appt.patientName, 'PATIENT', 'Booked Appointment', `Scheduled appointment with ${appt.doctorName} for ${new Date(appt.start).toLocaleString()}.`);
    return newAppt;
  }

  static deleteAppointment(apptId: string) {
    const appts = this.getAppointments();
    const appt = appts.find(a => a.id === apptId);
    if (appt) {
      const filtered = appts.filter(a => a.id !== apptId);
      this.saveAppointments(filtered);
      this.addAuditLog('System', 'SYSTEM', 'Cancelled Appointment', `Removed appointment of ${appt.patientName} with ${appt.doctorName}.`);
    }
  }

  static matchWaitlistForSlot(appt: Appointment): WaitlistItem[] {
    const waitlist = this.getWaitlist();
    return waitlist
      .filter(item => item.preferredDoctors.includes(appt.doctorId) || item.preferredDoctors.length === 0)
      .sort((a, b) => {
        const urgencyScore = { Critical: 4, High: 3, Medium: 2, Low: 1 };
        const scoreA = urgencyScore[a.urgency] * 10 - a.distanceMiles;
        const scoreB = urgencyScore[b.urgency] * 10 - b.distanceMiles;
        return scoreB - scoreA;
      });
  }

  static fillSlotFromWaitlist(apptId: string, waitlistId: string) {
    const appts = this.getAppointments();
    const waitlist = this.getWaitlist();
    
    const apptIndex = appts.findIndex(a => a.id === apptId);
    const waitIndex = waitlist.findIndex(w => w.id === waitlistId);

    if (apptIndex !== -1 && waitIndex !== -1) {
      const originalAppt = appts[apptIndex];
      const waitItem = waitlist[waitIndex];
      const patient = this.getPatients().find(p => p.id === waitItem.patientId);

      originalAppt.patientId = waitItem.patientId;
      originalAppt.patientName = waitItem.patientName;
      originalAppt.patientPhone = patient?.phone || '(555) 000-0000';
      originalAppt.status = 'CONFIRMED';
      originalAppt.noShowProbability = 15;
      originalAppt.lateProbability = 10;
      originalAppt.predictionFactors = ['Accepted urgent waitlist slot', 'Lives nearby'];

      const newWaitlist = waitlist.filter(w => w.id !== waitlistId);
      this.saveWaitlist(newWaitlist);
      this.saveAppointments(appts);

      this.addAuditLog('Alice Vance', 'RECEPTIONIST', 'Auto-Filled Cancelled Slot', `Assigned ${waitItem.patientName} (Waitlist) to the ${originalAppt.doctorName} slot at ${new Date(originalAppt.start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}.`);
    }
  }

  static optimizeSchedule() {
    const appts = this.getAppointments();
    
    let shiftedCount = 0;
    const sorted = [...appts].sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
    const doctors = Array.from(new Set(sorted.map(a => a.doctorId)));

    doctors.forEach(docId => {
      const docAppts = sorted.filter(a => a.doctorId === docId && a.status !== 'CANCELLED' && a.status !== 'NOSHOW');
      for (let i = 1; i < docAppts.length; i++) {
        const prev = docAppts[i-1];
        const curr = docAppts[i];

        const prevEnd = new Date(prev.end).getTime();
        const currStart = new Date(curr.start).getTime();
        const diffMinutes = (currStart - prevEnd) / (1000 * 60);

        if (diffMinutes > 15 && diffMinutes < 90) {
          const newStart = new Date(prevEnd + 15 * 60000);
          const durationMs = new Date(curr.end).getTime() - currStart;
          const newEnd = new Date(newStart.getTime() + durationMs);

          const apptInStore = appts.find(a => a.id === curr.id);
          if (apptInStore) {
            apptInStore.start = newStart.toISOString().replace('Z', '');
            apptInStore.end = newEnd.toISOString().replace('Z', '');
            shiftedCount++;
          }
        }
      }
    });

    if (shiftedCount > 0) {
      this.saveAppointments(appts);
      this.addAuditLog('System Optimizer', 'SYSTEM', 'Optimize Schedule', `Rearranged and consolidated ${shiftedCount} appointments to reduce operational gaps.`);
    }
    return shiftedCount;
  }

  static runSimulation(doctorId: string): SimulationResult {
    if (doctorId === 'doc-1') {
      return { waitTimeIncreasePercent: 32, revenueLossDollars: 4500, patientsAffected: 61, staffOvertimeHours: 2.5 };
    } else if (doctorId === 'doc-4') {
      return { waitTimeIncreasePercent: 40, revenueLossDollars: 5800, patientsAffected: 78, staffOvertimeHours: 3.0 };
    } else {
      return { waitTimeIncreasePercent: 18, revenueLossDollars: 2100, patientsAffected: 24, staffOvertimeHours: 1.0 };
    }
  }

  static triggerSelfHealing(clinicId: string) {
    const appts = this.getAppointments();
    const waitlist = this.getWaitlist();
    const doctors = this.getDoctors();
    const queue = this.getQueue();
    const notifications = this.getNotifications();
    const agents = this.getAgents();

    let reassignedCount = 0;
    let waitlistFilledCount = 0;
    let trafficShiftedCount = 0;

    const sickDocId = 'doc-1';
    const sickDoc = doctors.find(d => d.id === sickDocId);
    const backupDoc = doctors.find(d => d.id === 'doc-3');

    if (sickDoc && backupDoc) {
      sickDoc.workloadScore = 0;
      sickDoc.energyScore = 0;
      
      appts.forEach(appt => {
        if (appt.doctorId === sickDocId && appt.clinicId === clinicId && appt.status !== 'CANCELLED') {
          appt.doctorId = backupDoc.id;
          appt.doctorName = backupDoc.name;
          appt.matchScore = 88;
          appt.notes = `${appt.notes || ''} [HEALED: Reassigned due to clinician emergency leave.]`;
          reassignedCount++;
        }
      });
    }

    const lowMatchAppts = appts.filter(a => a.status === 'PENDING' && a.clinicId === clinicId);
    if (lowMatchAppts.length > 0 && waitlist.length > 0) {
      const cancelTarget = lowMatchAppts[0];
      cancelTarget.status = 'CANCELLED';
      
      const waitItem = waitlist[0];
      const match = waitlist.filter(w => w.id !== waitItem.id);
      this.saveWaitlist(match);

      const targetDoctor = doctors.find(d => d.id === waitItem.preferredDoctors[0] || d.id === 'doc-2');
      const startISO = cancelTarget.start;
      const endISO = cancelTarget.end;

      const healedAppt: Appointment = {
        id: `appt-healed-${Date.now()}`,
        patientId: waitItem.patientId,
        patientName: waitItem.patientName,
        patientPhone: '(555) 123-4567',
        doctorId: targetDoctor?.id || 'doc-2',
        doctorName: targetDoctor?.name || 'Dr. Marcus Vance',
        clinicId: clinicId,
        roomId: cancelTarget.roomId,
        roomName: cancelTarget.roomName,
        start: startISO,
        end: endISO,
        status: 'CONFIRMED',
        noShowProbability: 12,
        lateProbability: 15,
        predictionFactors: ['Auto-healed from Critical Waitlist'],
        treatmentDurationMinutes: cancelTarget.treatmentDurationMinutes,
        treatmentType: waitItem.reason.split(',')[0],
        matchScore: 96,
        travelCluster: false
      };
      
      appts.push(healedAppt);
      waitlistFilledCount++;
    }

    appts.forEach(appt => {
      if (appt.patientId === 'pat-1' && appt.status !== 'CANCELLED') {
        const originalStart = new Date(appt.start);
        const newStart = new Date(originalStart.getTime() + 20 * 60000);
        const duration = appt.treatmentDurationMinutes * 60000;
        const newEnd = new Date(newStart.getTime() + duration);

        appt.start = newStart.toISOString().replace('Z', '');
        appt.end = newEnd.toISOString().replace('Z', '');
        appt.notes = `${appt.notes || ''} [HEALED: Shifted 20m due to active traffic congestion report on I-95.]`;
        trafficShiftedCount++;
      }
    });

    this.saveAppointments(appts);
    this.saveDoctors(doctors);

    if (queue.length > 0) {
      queue[0].roomName = 'Consultation Room 3';
      this.saveQueue(queue);
    }

    // Mutate Agent Statuses to show active Self-Healing logs
    agents.forEach(ag => {
      if (ag.id === 'agent-1') {
        ag.status = 'EXECUTING';
        ag.logs.unshift('[SELF-HEAL] Re-allocated appointments and balanced queues.');
      } else if (ag.id === 'agent-3') {
        ag.status = 'IDLE';
        ag.logs.unshift('[SELF-HEAL] Sent WhatsApp time update notifications.');
      } else if (ag.id === 'agent-6') {
        ag.status = 'IDLE';
        ag.logs.unshift('[SELF-HEAL] Clinician workload rebalanced successfully.');
      }
    });
    this.saveAgents(agents);

    const healingNotification: Notification = {
      id: `not-healed-${Date.now()}`,
      userId: 'all',
      title: 'AI Self-Healing Schedule Triggered',
      message: `System resolved disruptions: Reassigned ${reassignedCount} slots, filled ${waitlistFilledCount} cancellations, offset ${trafficShiftedCount} traffic delays.`,
      type: 'success',
      read: false,
      createdAt: new Date().toISOString()
    };
    notifications.unshift(healingNotification);
    this.saveNotifications(notifications);

    this.addAuditLog('AI Self-Healing Engine', 'SYSTEM', 'Self-Healing Rebalance', 
      `Schedule automatically healed. Reassigned: ${reassignedCount}, Waitlist Fills: ${waitlistFilledCount}, Traffic Shifts: ${trafficShiftedCount}.`
    );

    return {
      reassignedCount,
      waitlistFilledCount,
      trafficShiftedCount
    };
  }
}
