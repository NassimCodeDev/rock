import React from "react";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-basalt selection:bg-clay/20">
      
      {/* Minimal Header */}
      <nav className="py-8 px-6 md:px-12 lg:px-20 border-b border-basalt/10 flex items-center justify-between sticky top-0 bg-background z-50">
         <Link href="/" className="font-heading text-2xl tracking-tight text-basalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay">
            AuraStone
         </Link>
         <Link href="/" className="font-sans text-[0.65rem] tracking-[0.2em] uppercase font-bold text-basalt/60 hover:text-clay transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay">
            Return to Protocol
         </Link>
      </nav>

      {/* Content */}
      <section className="py-24 max-w-3xl mx-auto px-6">
        <span className="font-sans text-[0.65rem] tracking-[0.3em] uppercase text-clay font-bold mb-8 block">Policy 01</span>
        <h1 className="text-4xl md:text-6xl font-heading mb-16 leading-[1.1]">Privacy & Security Core.</h1>

        <div className="space-y-12 font-sans text-[0.95rem] text-basalt/80 leading-[1.9] font-medium">
          
          <div>
            <h2 className="font-heading text-2xl text-basalt mb-4">Data Restraint.</h2>
            <p className="mb-4">
              We collect only the absolute minimum telemetry required to fulfill your order. Your name, secure shipping destination, and basic contact protocols. We do not engage in lateral data sharing or secondary market monetization of our client list.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl text-basalt mb-4">Payment Infrastructure.</h2>
            <p className="mb-4">
              All financial logic is offloaded definitively to Stripe. We do not touch, route, or store your credit card artifacts on AuraStone servers. Payment execution runs through isolated, encrypted SSL tunnels.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl text-basalt mb-4">Tracking & Cookies.</h2>
            <p className="mb-4">
              We employ critical session tracking exclusively for cart continuity and fraud prevention. We do not inject invasive cross-site advertisement tracking pixels.
            </p>
          </div>

          <div className="border-t border-basalt/10 pt-12 mt-12">
            <h2 className="font-heading text-2xl text-basalt mb-4">Right of Erasure.</h2>
            <p className="mb-4">
              If you wish to have your shipping metrics deleted from our physical fulfillment logs entirely, contact the concierge directly at <a href="mailto:concierge@aurastone.com" className="text-clay hover:underline">concierge@aurastone.com</a>.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-basalt text-background py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-background/10 pt-16">
           <div className="font-heading text-3xl tracking-tight">AuraStone</div>
           <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-background/40 font-bold">
             © 2026 Aurastone.
           </p>
        </div>
      </footer>
    </main>
  );
}
