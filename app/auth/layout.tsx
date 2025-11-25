'use client';

import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card/30 flex flex-col md:flex-row">
      {/* Left Side - Branding */}
      <motion.div 
        className="hidden md:flex md:w-1/2 flex-col justify-between p-8 bg-gradient-to-b from-primary/10 to-accent/5"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3">
          <Shield className="w-10 h-10 text-accent" />
          <h1 className="text-2xl font-bold text-foreground">EnProbe</h1>
        </div>
        
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Continuous Security Testing
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Enterprise-grade vulnerability management across multiple testing services. Collaborate, automate, and reduce risk faster.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent font-bold">✓</div>
              <div>
                <p className="font-semibold text-foreground">Multi-Service Testing</p>
                <p className="text-sm text-muted-foreground">WAPT, MAPT, WSPT, NTPT, SCR, SCA</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent font-bold">✓</div>
              <div>
                <p className="font-semibold text-foreground">Real-time Collaboration</p>
                <p className="text-sm text-muted-foreground">Teams, comments, watchers, SLA tracking</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent font-bold">✓</div>
              <div>
                <p className="font-semibold text-foreground">Compliance Ready</p>
                <p className="text-sm text-muted-foreground">Audit logs, evidence tracking, reports</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">© 2025 EnProbe. All rights reserved.</p>
      </motion.div>

      {/* Right Side - Form */}
      <motion.div 
        className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-8"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="w-full max-w-md">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
