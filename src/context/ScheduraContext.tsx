'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Clinic,
  Doctor,
  Patient,
  Appointment,
  WaitlistItem,
  AutomationWorkflow,
  AuditLog,
  Notification,
  QueueItem,
  Equipment,
  AIAgent,
  SimulationResult,
  ScheduraStore,
  AppointmentStatus,
  INITIAL_CLINICS,
  INITIAL_DOCTORS,
  INITIAL_PATIENTS,
  INITIAL_APPOINTMENTS,
  INITIAL_WAITLIST,
  INITIAL_WORKFLOWS,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_QUEUE,
  INITIAL_EQUIPMENT,
  INITIAL_AGENTS
} from '@/lib/mockData';

interface ScheduraContextType {
  role: 'ADMIN' | 'RECEPTIONIST' | 'DOCTOR' | 'PATIENT';
  setRole: (role: 'ADMIN' | 'RECEPTIONIST' | 'DOCTOR' | 'PATIENT') => void;
  activeClinic: Clinic;
  setActiveClinic: (clinic: Clinic) => void;
  clinics: Clinic[];
  doctors: Doctor[];
  patients: Patient[];
  appointments: Appointment[];
  waitlist: WaitlistItem[];
  workflows: AutomationWorkflow[];
  auditLogs: AuditLog[];
  notifications: Notification[];
  queue: QueueItem[];
  equipment: Equipment[];
  agents: AIAgent[];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  
  // Mutations & Operations Actions
  updateAppointmentStatus: (apptId: string, status: AppointmentStatus) => void;
  addAppointment: (appt: Omit<Appointment, 'id' | 'noShowProbability' | 'lateProbability' | 'predictionFactors' | 'matchScore' | 'travelCluster'>) => Appointment;
  deleteAppointment: (apptId: string) => void;
  runScheduleOptimizer: () => number;
  assignWaitlistToSlot: (apptId: string, waitlistId: string) => void;
  clearNotifications: () => void;
  markNotificationRead: (id: string) => void;
  
  // Pivot Actions
  runSimulation: (doctorId: string) => SimulationResult;
  triggerSelfHealing: () => { reassignedCount: number; waitlistFilledCount: number; trafficShiftedCount: number };
  refreshData: () => void;
}

const ScheduraContext = createContext<ScheduraContextType | undefined>(undefined);

export const ScheduraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<'ADMIN' | 'RECEPTIONIST' | 'DOCTOR' | 'PATIENT'>('RECEPTIONIST');
  const [clinics, setClinics] = useState<Clinic[]>(INITIAL_CLINICS);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [activeClinic, setActiveClinicState] = useState<Clinic>(INITIAL_CLINICS[0]);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [waitlist, setWaitlist] = useState<WaitlistItem[]>(INITIAL_WAITLIST);
  const [workflows, setWorkflows] = useState<AutomationWorkflow[]>(INITIAL_WORKFLOWS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [queue, setQueue] = useState<QueueItem[]>(INITIAL_QUEUE);
  const [equipment, setEquipment] = useState<Equipment[]>(INITIAL_EQUIPMENT);
  const [agents, setAgents] = useState<AIAgent[]>(INITIAL_AGENTS);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Load from store on mount
  useEffect(() => {
    refreshData();

    // Check system preference for theme or saved theme
    if (typeof window !== 'undefined') {
      const savedTheme = window.localStorage.getItem('schedura_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? 'dark' : 'light');
      }
    }
  }, []);

  const refreshData = () => {
    setClinics(ScheduraStore.getClinics());
    setDoctors(ScheduraStore.getDoctors());
    setPatients(ScheduraStore.getPatients());
    
    const loadedClinics = ScheduraStore.getClinics();
    if (loadedClinics.length > 0 && !activeClinic.id) {
      setActiveClinicState(loadedClinics[0]);
    }
    
    setAppointments(ScheduraStore.getAppointments());
    setWaitlist(ScheduraStore.getWaitlist());
    setWorkflows(ScheduraStore.getWorkflows());
    setAuditLogs(ScheduraStore.getAuditLogs());
    setNotifications(ScheduraStore.getNotifications());
    setQueue(ScheduraStore.getQueue());
    setEquipment(ScheduraStore.getEquipment());
    setAgents(ScheduraStore.getAgents());
  };

  // Update theme class on HTML element
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('schedura_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setRole = (newRole: 'ADMIN' | 'RECEPTIONIST' | 'DOCTOR' | 'PATIENT') => {
    setRoleState(newRole);
    ScheduraStore.addAuditLog('System Switcher', newRole, 'Switch User Role', `Switched active dashboard perspective to ${newRole}.`);
    setAuditLogs(ScheduraStore.getAuditLogs());
  };

  const setActiveClinic = (clinic: Clinic) => {
    setActiveClinicState(clinic);
    ScheduraStore.addAuditLog('System Switcher', role, 'Switch Clinic Focus', `Switched active clinic viewpoint to ${clinic.name}.`);
    setAuditLogs(ScheduraStore.getAuditLogs());
  };

  const updateAppointmentStatus = (apptId: string, status: AppointmentStatus) => {
    ScheduraStore.updateAppointmentStatus(apptId, status, `User (${role})`, role);
    setAppointments(ScheduraStore.getAppointments());
    setAuditLogs(ScheduraStore.getAuditLogs());

    if (status === 'CANCELLED') {
      const appt = ScheduraStore.getAppointments().find(a => a.id === apptId);
      if (appt) {
        const matches = ScheduraStore.matchWaitlistForSlot(appt);
        if (matches.length > 0) {
          const matchedPatient = matches[0];
          const newNot: Notification = {
            id: `not-${Date.now()}`,
            userId: 'all',
            title: 'Auto-Waitlist Candidate Found',
            message: `${matchedPatient.patientName} (${matchedPatient.urgency} urgency) matches cancelled slot for ${appt.doctorName}. Click to book.`,
            type: 'warning',
            read: false,
            createdAt: new Date().toISOString()
          };
          const currentNots = ScheduraStore.getNotifications();
          currentNots.unshift(newNot);
          ScheduraStore.saveNotifications(currentNots);
          setNotifications(currentNots);
        }
      }
    }
  };

  const addAppointment = (appt: Omit<Appointment, 'id' | 'noShowProbability' | 'lateProbability' | 'predictionFactors' | 'matchScore' | 'travelCluster'>) => {
    const newAppt = ScheduraStore.addAppointment(appt);
    setAppointments(ScheduraStore.getAppointments());
    setAuditLogs(ScheduraStore.getAuditLogs());

    const flows = ScheduraStore.getWorkflows();
    const stdFlow = flows.find(f => f.id === 'flow-3');
    if (stdFlow) {
      stdFlow.runCount += 1;
      ScheduraStore.saveWorkflows(flows);
      setWorkflows(flows);
    }

    if (newAppt.noShowProbability > 75) {
      const alertNot: Notification = {
        id: `not-alert-${Date.now()}`,
        userId: 'all',
        title: 'Critical No-Show Risk Alert',
        message: `New appointment for ${newAppt.patientName} has a ${newAppt.noShowProbability}% no-show risk. Special confirmation required.`,
        type: 'alert',
        read: false,
        createdAt: new Date().toISOString()
      };
      const currentNots = ScheduraStore.getNotifications();
      currentNots.unshift(alertNot);
      ScheduraStore.saveNotifications(currentNots);
      setNotifications(currentNots);

      const riskFlow = flows.find(f => f.id === 'flow-1');
      if (riskFlow) {
        riskFlow.runCount += 1;
        ScheduraStore.saveWorkflows(flows);
        setWorkflows(flows);
      }
    }

    return newAppt;
  };

  const deleteAppointment = (apptId: string) => {
    ScheduraStore.deleteAppointment(apptId);
    setAppointments(ScheduraStore.getAppointments());
    setAuditLogs(ScheduraStore.getAuditLogs());
  };

  const runScheduleOptimizer = () => {
    const shifted = ScheduraStore.optimizeSchedule();
    if (shifted > 0) {
      setAppointments(ScheduraStore.getAppointments());
      setAuditLogs(ScheduraStore.getAuditLogs());

      const flows = ScheduraStore.getWorkflows();
      const optFlow = flows.find(f => f.id === 'flow-2');
      if (optFlow) {
        optFlow.runCount += 1;
        ScheduraStore.saveWorkflows(flows);
        setWorkflows(flows);
      }

      const successNot: Notification = {
        id: `not-opt-${Date.now()}`,
        userId: 'all',
        title: 'Schedule Optimizer Complete',
        message: `Successfully rearranged calendar slots. Reduced gaps for ${shifted} appointments.`,
        type: 'success',
        read: false,
        createdAt: new Date().toISOString()
      };
      const currentNots = ScheduraStore.getNotifications();
      currentNots.unshift(successNot);
      ScheduraStore.saveNotifications(currentNots);
      setNotifications(currentNots);
    }
    return shifted;
  };

  const assignWaitlistToSlot = (apptId: string, waitlistId: string) => {
    ScheduraStore.fillSlotFromWaitlist(apptId, waitlistId);
    setAppointments(ScheduraStore.getAppointments());
    setWaitlist(ScheduraStore.getWaitlist());
    setAuditLogs(ScheduraStore.getAuditLogs());

    const flows = ScheduraStore.getWorkflows();
    const wlFlow = flows.find(f => f.id === 'flow-2');
    if (wlFlow) {
      wlFlow.runCount += 1;
      ScheduraStore.saveWorkflows(flows);
      setWorkflows(flows);
    }

    const currentNots = ScheduraStore.getNotifications().filter(n => !n.message.includes(waitlistId));
    ScheduraStore.saveNotifications(currentNots);
    setNotifications(currentNots);
  };

  const clearNotifications = () => {
    ScheduraStore.saveNotifications([]);
    setNotifications([]);
  };

  const markNotificationRead = (id: string) => {
    const nots = ScheduraStore.getNotifications();
    const item = nots.find(n => n.id === id);
    if (item) {
      item.read = true;
      ScheduraStore.saveNotifications(nots);
      setNotifications(nots);
    }
  };

  const runSimulation = (doctorId: string) => {
    return ScheduraStore.runSimulation(doctorId);
  };

  const triggerSelfHealing = () => {
    const result = ScheduraStore.triggerSelfHealing(activeClinic.id);
    refreshData();
    return result;
  };

  return (
    <ScheduraContext.Provider
      value={{
        role,
        setRole,
        activeClinic,
        setActiveClinic,
        clinics,
        doctors,
        patients,
        appointments,
        waitlist,
        workflows,
        auditLogs,
        notifications,
        queue,
        equipment,
        agents,
        theme,
        toggleTheme,
        
        updateAppointmentStatus,
        addAppointment,
        deleteAppointment,
        runScheduleOptimizer,
        assignWaitlistToSlot,
        clearNotifications,
        markNotificationRead,
        
        runSimulation,
        triggerSelfHealing,
        refreshData
      }}
    >
      {children}
    </ScheduraContext.Provider>
  );
};

export const useSchedura = () => {
  const context = useContext(ScheduraContext);
  if (context === undefined) {
    throw new Error('useSchedura must be used within a ScheduraProvider');
  }
  return context;
};
