import React from 'react';
import Link from 'next/link';
import { Activity, ShieldCheck, Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function MarketingFooter() {
  return (
    <footer className="bg-card border-t border-border mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="bg-primary/10 text-primary p-2 rounded-lg group-hover:bg-primary/20 transition-all duration-200">
                <Activity className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Schedura<span className="text-primary font-black ml-0.5">AI</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              Smarter healthcare scheduling. Predict no-shows, optimize doctor calendars, and automate reminders with clinical scheduling intelligence.
            </p>
            
            {/* HIPAA Compliance Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>HIPAA Compliant & Encrypted</span>
            </div>
          </div>

          {/* Links Grid */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product</h3>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link href="/features" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      AI Smart Calendar
                    </Link>
                  </li>
                  <li>
                    <Link href="/features#no-show" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      No-Show Predictions
                    </Link>
                  </li>
                  <li>
                    <Link href="/pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Pricing Plans
                    </Link>
                  </li>
                  <li>
                    <Link href="/security" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Security & Compliance
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Solutions</h3>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link href="/solutions/healthcare" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      General Practices
                    </Link>
                  </li>
                  <li>
                    <Link href="/solutions/dental" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Dental Practices
                    </Link>
                  </li>
                  <li>
                    <Link href="/solutions/hospitals" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Hospitals & Groups
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contact Sales</h3>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>sales@schedura.ai</span>
                  </li>
                  <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>+1 (800) 555-AI-SCHED</span>
                  </li>
                  <li className="flex items-start space-x-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary mt-0.5" />
                    <span>100 Medical Plaza, Suite 400, Metropolis, NY</span>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Legal</h3>
                <ul className="mt-4 space-y-2">
                  <li>
                    <span className="text-sm text-muted-foreground block cursor-not-allowed">Privacy Policy</span>
                  </li>
                  <li>
                    <span className="text-sm text-muted-foreground block cursor-not-allowed">Terms of Service</span>
                  </li>
                  <li>
                    <span className="text-sm text-muted-foreground block cursor-not-allowed">BAA Agreement</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
        
        {/* Footer Bottom */}
        <div className="mt-12 border-t border-border pt-8 flex flex-col gap-3 md:flex-row items-center justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Schedura AI Inc. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Healthcare system by{' '}
            <a
              href="https://www.medclinicx.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
            >
              Med Clinic X
            </a>
          </p>
          <p className="text-xs text-muted-foreground flex items-center">
            Made with <Heart className="h-3 w-3 text-red-500 mx-1 fill-red-500" /> for modern healthcare operations.
          </p>
        </div>
      </div>
    </footer>
  );
}
