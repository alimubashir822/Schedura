'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Activity, 
  Calendar, 
  TrendingUp, 
  PhoneCall, 
  UserSquare, 
  BarChart3, 
  Sliders, 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Search,
  Building,
  User,
  LogOut,
  Sparkles,
  Command,
  HelpCircle,
  AlertTriangle,
  CheckCircle,
  Network
} from 'lucide-react';
import { useSchedura } from '@/context/ScheduraContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { 
    role, 
    setRole, 
    activeClinic, 
    setActiveClinic, 
    clinics, 
    notifications, 
    theme, 
    toggleTheme,
    markNotificationRead,
    clearNotifications,
    triggerSelfHealing,
    runScheduleOptimizer
  } = useSchedura();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');
  
  const pathname = usePathname();
  const router = useRouter();
  const paletteRef = useRef<HTMLDivElement>(null);

  // Command palette listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsCommandOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle click outside command palette
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setIsCommandOpen(false);
      }
    };
    if (isCommandOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCommandOpen]);

  const commandItems = [
    { name: 'AI Self-Healing Schedule', category: 'Operations', shortcut: 'SH', action: () => { triggerSelfHealing(); alert('Self-Healing schedule triggered via Command Palette.'); setIsCommandOpen(false); } },
    { name: 'AI Optimize Calendar Gaps', category: 'Operations', shortcut: 'OPT', action: () => { runScheduleOptimizer(); alert('Schedule optimization complete.'); setIsCommandOpen(false); } },
    { name: 'Switch to Admin View', category: 'Access Perspectives', shortcut: 'ADM', action: () => { setRole('ADMIN'); router.push('/dashboard/calendar'); setIsCommandOpen(false); } },
    { name: 'Switch to Receptionist View', category: 'Access Perspectives', shortcut: 'REC', action: () => { setRole('RECEPTIONIST'); router.push('/dashboard/reception'); setIsCommandOpen(false); } },
    { name: 'Switch to Doctor View', category: 'Access Perspectives', shortcut: 'DOC', action: () => { setRole('DOCTOR'); router.push('/dashboard/doctor'); setIsCommandOpen(false); } },
    { name: 'Switch to Patient Portal', category: 'Access Perspectives', shortcut: 'PAT', action: () => { setRole('PATIENT'); router.push('/portal'); setIsCommandOpen(false); } },
    { name: 'Open Smart Calendar Grid', category: 'Navigation', shortcut: 'CAL', action: () => { router.push('/dashboard/calendar'); setIsCommandOpen(false); } },
    { name: 'Open Prediction Analysis', category: 'Navigation', shortcut: 'PRED', action: () => { router.push('/dashboard/predictions'); setIsCommandOpen(false); } },
    { name: 'Open Operations Center', category: 'Navigation', shortcut: 'OPS', action: () => { router.push('/dashboard/operations'); setIsCommandOpen(false); } },
    { name: 'Open Analytics Center', category: 'Navigation', shortcut: 'AN', action: () => { router.push('/dashboard/analytics'); setIsCommandOpen(false); } }
  ];

  const filteredCommands = commandItems.filter(item => 
    item.name.toLowerCase().includes(commandQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(commandQuery.toLowerCase())
  );

  const productModules = [
    {
      title: 'Schedura Operations',
      links: [
        { name: 'AI Command Center', href: '/dashboard', icon: <Network className="h-4.5 w-4.5" /> },
        { name: 'Operations Center', href: '/dashboard/operations', icon: <PhoneCall className="h-4.5 w-4.5" /> }
      ]
    },
    {
      title: 'Schedura Scheduling',
      links: [
        { name: 'Smart Calendar', href: '/dashboard/calendar', icon: <Calendar className="h-4.5 w-4.5" /> },
        { name: 'AI Prediction Engine', href: '/dashboard/predictions', icon: <TrendingUp className="h-4.5 w-4.5" /> }
      ]
    },
    {
      title: 'Schedura Analytics',
      links: [
        { name: 'Analytics Platform', href: '/dashboard/analytics', icon: <BarChart3 className="h-4.5 w-4.5" /> }
      ]
    },
    {
      title: 'Schedura Automation',
      links: [
        { name: 'Automation Center', href: '/dashboard/automation', icon: <Sliders className="h-4.5 w-4.5" /> }
      ]
    }
  ];

  const unreadNotifs = notifications.filter(n => !n.read);

  return (
    <div className="min-h-screen flex bg-background text-foreground transition-colors duration-200">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card shrink-0">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <Activity className="h-5 w-5 animate-pulse" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Schedura<span className="text-primary font-black ml-0.5">AI</span>
            </span>
          </Link>
        </div>

        {/* Modular Navigation Categories */}
        <nav className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
          {productModules.map((category) => (
            <div key={category.title} className="space-y-1">
              <p className="text-4xs font-bold text-muted-foreground uppercase tracking-widest px-3">
                {category.title}
              </p>
              <div className="space-y-0.5 pt-1">
                {category.links.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`flex items-center px-3 py-2 text-xs font-semibold rounded-lg transition-all ${
                        active 
                          ? 'bg-primary text-primary-foreground shadow-md shadow-primary/10' 
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <span className="mr-2.5">{link.icon}</span>
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer profile Switch */}
        <div className="p-4 border-t border-border bg-muted/20 space-y-3">
          <div className="text-2xs text-muted-foreground font-semibold px-2 uppercase tracking-widest">
            Logged In As
          </div>
          <div className="flex items-center space-x-3 px-2">
            <div className="h-9 w-9 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold text-sm">
              {role.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">
                {role === 'ADMIN' ? 'Dr. Helen Chen' : role === 'RECEPTIONIST' ? 'Alice Vance' : role === 'DOCTOR' ? 'Dr. Marcus Vance' : 'Sarah Connor'}
              </p>
              <p className="text-2xs text-muted-foreground font-medium">{role}</p>
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center justify-center w-full px-3 py-2 text-xs font-bold border border-border rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
          >
            <LogOut className="mr-1.5 h-3.5 w-3.5" />
            <span>Exit Sandbox</span>
          </Link>
        </div>
      </aside>

      {/* Sidebar - Mobile Menu Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop click close helper */}
          <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-background/80 backdrop-blur-sm cursor-pointer" />
          <div className="w-64 bg-card border-r border-border flex flex-col animate-fade-in relative z-10">
            <div className="h-16 flex items-center justify-between px-6 border-b border-border">
              <Link href="/" className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-primary" />
                <span className="text-lg font-bold">ScheduraAI</span>
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="p-1 rounded-lg hover:bg-muted">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-6">
              {productModules.map((category) => (
                <div key={category.title} className="space-y-1">
                  <p className="text-4xs font-bold text-muted-foreground uppercase tracking-widest px-3">
                    {category.title}
                  </p>
                  <div className="space-y-0.5 pt-1">
                    {category.links.map((link) => {
                      const active = pathname === link.href;
                      return (
                        <Link
                          key={link.name}
                          href={link.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`flex items-center px-3 py-2 text-xs font-semibold rounded-lg ${
                            active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
                          }`}
                        >
                          <span className="mr-2.5">{link.icon}</span>
                          <span>{link.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
            <div className="p-4 border-t border-border">
              <Link
                href="/"
                className="flex items-center justify-center w-full px-3 py-2 text-xs font-bold border border-border rounded-lg"
              >
                <span>Exit Sandbox</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 sm:px-6 lg:px-8 relative z-20 transition-colors duration-200">
          
          {/* Left: Mobile trigger & Search trigger box */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="p-2 rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden focus:outline-none"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            {/* Search Box Trigger for Palette */}
            <button
              onClick={() => setIsCommandOpen(true)}
              className="flex items-center relative w-56 px-3 py-1.5 rounded-lg bg-muted/50 hover:bg-muted border border-border text-xs text-muted-foreground text-left transition-all duration-150 focus:outline-none cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 mr-2 shrink-0" />
              <span className="flex-1">Search commands...</span>
              <kbd className="hidden sm:inline-flex items-center bg-card px-1.5 py-0.5 rounded border border-border font-mono text-[9px] font-bold text-muted-foreground space-x-0.5 leading-none shrink-0">
                <Command className="h-2 w-2" />
                <span>K</span>
              </kbd>
            </button>
          </div>

          {/* Right: Clinic Selector, Role switcher, notifications, theme */}
          <div className="flex items-center space-x-3">
            
            {/* Clinic Dropdown */}
            <div className="flex items-center space-x-1">
              <Building className="h-4 w-4 text-muted-foreground" />
              <select
                value={activeClinic?.id || ''}
                onChange={(e) => {
                  const selected = clinics.find(c => c.id === e.target.value);
                  if (selected) setActiveClinic(selected);
                }}
                className="bg-transparent text-xs font-bold text-foreground border-none focus:outline-none focus:ring-0 pr-6 cursor-pointer"
              >
                {clinics.map(c => (
                  <option key={c.id} value={c.id} className="bg-card text-foreground">
                    {c.name.split(' ')[0]}
                  </option>
                ))}
              </select>
            </div>

            {/* User Role Switcher Dropdown (Sandbox Feature) */}
            <div className="flex items-center space-x-1 border-l border-border pl-3">
              <User className="h-4 w-4 text-primary" />
              <select
                value={role}
                onChange={(e) => {
                  const val = e.target.value as any;
                  setRole(val);
                  
                  if (val === 'DOCTOR') router.push('/dashboard/doctor');
                  else if (val === 'PATIENT') router.push('/portal');
                  else if (val === 'RECEPTIONIST') router.push('/dashboard/reception');
                  else router.push('/dashboard');
                }}
                className="bg-primary/10 text-primary text-2xs font-extrabold border border-primary/20 rounded-md py-1 px-2.5 focus:outline-none focus:ring-0 cursor-pointer"
              >
                <option value="ADMIN" className="bg-card text-foreground">Role: Admin</option>
                <option value="RECEPTIONIST" className="bg-card text-foreground">Role: Receptionist</option>
                <option value="DOCTOR" className="bg-card text-foreground">Role: Doctor</option>
                <option value="PATIENT" className="bg-card text-foreground">Role: Patient Portal</option>
              </select>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors focus:outline-none"
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Notifications Panel */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors focus:outline-none relative"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive animate-ping" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl bg-card border border-border shadow-2xl p-4 animate-fade-in z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-border">
                    <span className="text-xs font-bold text-foreground">Operational Alerts</span>
                    {notifications.length > 0 && (
                      <button
                        onClick={clearNotifications}
                        className="text-3xs font-extrabold uppercase text-primary hover:underline"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  <div className="mt-3 max-h-60 overflow-y-auto space-y-3 no-scrollbar">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-muted-foreground text-center py-6">No active system alerts.</p>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => {
                            markNotificationRead(n.id);
                            if (n.title.includes('Waitlist')) {
                              router.push('/dashboard/reception');
                            }
                          }}
                          className={`p-2.5 rounded-lg border text-left cursor-pointer transition-colors ${
                            n.read 
                              ? 'border-border bg-card opacity-60' 
                              : n.type === 'alert' 
                                ? 'border-red-500/20 bg-red-500/5 hover:bg-red-500/10'
                                : n.type === 'warning'
                                  ? 'border-yellow-500/20 bg-yellow-500/5 hover:bg-yellow-500/10'
                                  : 'border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10'
                          }`}
                        >
                          <div className="flex items-center space-x-1.5 text-2xs font-extrabold">
                            {n.type === 'alert' && <AlertTriangle className="h-3.5 w-3.5 text-red-500" />}
                            {n.type === 'success' && <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />}
                            <span className={
                              n.type === 'alert' ? 'text-red-500' : n.type === 'warning' ? 'text-yellow-500' : 'text-emerald-500'
                            }>
                              {n.title}
                            </span>
                          </div>
                          <p className="text-xs text-foreground font-medium mt-1">{n.message}</p>
                          <p className="text-3xs text-muted-foreground mt-1">
                            {new Date(n.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-background">
          {children}
        </main>
      </div>

      {/* ⌘K Command Palette Overlay Modal */}
      {isCommandOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs p-4 pt-[15vh]">
          <div 
            ref={paletteRef}
            className="w-full max-w-lg rounded-2xl bg-card border border-border shadow-2xl p-4 animate-slide-up flex flex-col max-h-[50vh] relative overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center border-b border-border pb-3 relative">
              <Search className="absolute left-2 top-2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                autoFocus
                value={commandQuery}
                onChange={e => setCommandQuery(e.target.value)}
                placeholder="Type a command or perspective switch (e.g. 'absence', 'heal')..."
                className="w-full pl-9 pr-4 py-1.5 rounded-lg bg-muted/40 border border-border text-xs focus:outline-none"
              />
              <span className="absolute right-2 top-1.5 text-3xs bg-muted px-1.5 py-0.5 rounded border border-border text-muted-foreground uppercase">
                ESC
              </span>
            </div>

            {/* Command items list */}
            <div className="flex-1 overflow-y-auto mt-3 space-y-4 no-scrollbar pr-1">
              {filteredCommands.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-8">No matching commands found.</p>
              ) : (
                ['Operations', 'Access Perspectives', 'Navigation'].map(cat => {
                  const catItems = filteredCommands.filter(c => c.category === cat);
                  if (catItems.length === 0) return null;
                  
                  return (
                    <div key={cat} className="space-y-1.5">
                      <p className="text-4xs font-bold text-muted-foreground uppercase tracking-widest px-2">
                        {cat}
                      </p>
                      <div className="space-y-0.5">
                        {catItems.map((cmd) => (
                          <button
                            key={cmd.name}
                            onClick={cmd.action}
                            className="w-full text-left px-3 py-2 text-xs font-semibold rounded-lg hover:bg-primary/10 hover:text-primary transition-all flex items-center justify-between group cursor-pointer"
                          >
                            <span className="text-foreground group-hover:text-primary">{cmd.name}</span>
                            <span className="text-3xs bg-muted group-hover:bg-primary/20 group-hover:text-primary px-1.5 py-0.5 rounded border border-border/80 font-mono">
                              {cmd.shortcut}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
