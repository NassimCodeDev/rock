import React from "react";
import Image from "next/image";
import ClientHeader from "@/components/ClientHeader";
import CheckoutButton from "@/components/CheckoutButton";
import AnimateReveal from "@/components/AnimateReveal";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden selection:bg-clay/20 selection:text-basalt bg-background">
      <ClientHeader />

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-[90vh] md:min-h-screen w-full flex items-center pt-24 mb-32 overflow-hidden scroll-mt-32">
        <AnimateReveal direction="left" delay={500} duration={1600} className="absolute right-0 top-0 w-full md:w-[45vw] h-full bg-[#E5E3DB] md:block hidden">
          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="w-[50%] h-[75%] bg-[#1A1A18] rounded-[120px] relative flex flex-col justify-end p-8 shadow-[0_60px_100px_-20px_rgba(20,20,18,0.5)] transition-transform duration-1000 origin-bottom hover:scale-[1.01] overflow-hidden group">
              <span className="font-sans text-[0.55rem] text-background/30 uppercase tracking-[0.3em] font-medium leading-relaxed rotate-[-90deg] absolute left-[-2rem] top-1/2 z-10 mix-blend-overlay">
                Mass 01 / Basalt
              </span>
              <Image src="/rock/hero_stone.png" alt="AuraStone" fill className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-[2000ms]" />
            </div>
          </div>
        </AnimateReveal>

        <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 lg:px-20 relative z-10 grid grid-cols-12 md:pb-20">
          <div className="col-span-12 lg:col-span-8 pt-10">
            <AnimateReveal direction="up" delay={200}>
              <span className="font-sans text-[0.65rem] tracking-[0.25em] uppercase text-clay font-bold mb-10 block relative pl-10">
                <span className="absolute left-0 top-1/2 w-6 h-[1px] bg-clay"></span>
                Tactical Relief
              </span>
            </AnimateReveal>
            
            <AnimateReveal direction="up" delay={400}>
              <h1 className="text-[4.5rem] md:text-[7rem] lg:text-[9.5rem] font-heading font-light leading-[0.85] text-basalt tracking-[-0.03em] mix-blend-multiply mb-12 lg:mb-20">
                Heavy.<br className="hidden md:block"/> Quiet.<br/> Heat.
              </h1>
            </AnimateReveal>
            
            <div className="md:pl-2 max-w-md md:border-l border-basalt/10">
              <AnimateReveal direction="up" delay={600}>
                <p className="font-sans text-[0.95rem] md:text-base text-basalt/80 font-medium tracking-wide leading-[1.9] mb-12 md:pl-8">
                  Experience profound physical relief with our hand-carved, thermally calibrated basalt mass. An unyielding drop in nervous system tension.
                </p>
              </AnimateReveal>
              
              <AnimateReveal direction="up" delay={800}>
                <div className="md:pl-8 flex flex-col sm:flex-row sm:items-center gap-6">
                   <a href="#acquire" className="btn-luxury w-full sm:w-auto" aria-label="Add The Complete Set To Cart for 129 dollars">
                     Add To Cart — $129
                   </a>
                   <div className="hidden sm:flex items-center gap-4 text-[0.65rem] tracking-widest text-basalt/60 uppercase font-bold">
                      <span className="w-8 h-[1px] bg-basalt/20"></span>
                      <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#4B6D55] rounded-full"></div> In Stock</span>
                   </div>
                </div>
              </AnimateReveal>
            </div>
          </div>
        </div>

        <AnimateReveal direction="fade" delay={1200} className="absolute bottom-10 left-6 md:left-20 flex items-center gap-4 text-[0.55rem] font-sans uppercase tracking-[0.3em] font-medium text-basalt/40">
          <span>Scroll</span>
          <span className="w-[1px] h-10 bg-basalt/20"></span>
        </AnimateReveal>
      </section>

      {/* Manifesto Tension Block */}
      <section className="py-24 md:py-40 w-full">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <AnimateReveal direction="scale-up" delay={100}>
            <h2 className="font-heading text-4xl md:text-6xl text-basalt leading-[1.1] max-w-2xl mx-auto text-center mb-16">
              "Your body cannot resist the physics of dense volcanic heat."
            </h2>
          </AnimateReveal>
          
          <AnimateReveal direction="fade" delay={400}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 md:gap-12 text-[0.65rem] tracking-[0.2em] uppercase text-basalt font-semibold border-t border-basalt/10 pt-10 max-w-3xl mx-auto">
               <span className="flex items-center gap-3"><span className="text-clay text-base font-light" aria-hidden="true">I</span> Ethically Sourced Volcanic Reserve</span>
               <span className="flex items-center gap-3"><span className="text-clay text-base font-light" aria-hidden="true">II</span> Medical Grade Polish</span>
               <span className="flex items-center gap-3"><span className="text-clay text-base font-light" aria-hidden="true">III</span> Lifetime Structural Guarantee</span>
            </div>
          </AnimateReveal>
        </div>
      </section>

      {/* Use Cases / Editorial Tension spacing */}
      <section id="use-cases" className="py-24 md:py-40 w-full bg-surface overflow-hidden hover-hover:overflow-visible">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
           <div className="md:order-2 space-y-6 md:border-l border-basalt/10 md:pl-16">
             <AnimateReveal direction="up" delay={100}>
               <span className="font-sans text-xs tracking-[0.3em] uppercase text-clay font-bold block mb-4">Moments of Stillness</span>
               <h2 className="text-4xl md:text-5xl font-heading text-basalt mb-8">When to deploy thermal mass.</h2>
               <p className="font-sans text-[0.95rem] text-basalt/70 leading-[1.9] max-w-lg mb-10 border-b border-basalt/10 pb-10">
                 The stone is an extreme tool for acute physical stress. Most effective when the nervous system requires an immediate external anchor to force a return to baseline.
               </p>
             </AnimateReveal>

             <ul className="space-y-6 font-sans text-lg md:text-xl text-basalt font-medium">
               <AnimateReveal direction="left" delay={200}>
                 <li className="flex justify-between items-center group cursor-default">
                   <span>Post-Screen Trapezius Detox</span>
                   <span className="text-clay opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                 </li>
               </AnimateReveal>
               <AnimateReveal direction="left" delay={300}>
                 <li className="flex justify-between items-center group cursor-default">
                   <span>Evening Vagal Downshift</span>
                   <span className="text-clay opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                 </li>
               </AnimateReveal>
               <AnimateReveal direction="left" delay={400}>
                 <li className="flex justify-between items-center group cursor-default">
                   <span>Post-Workout Blood Vessel Dilation</span>
                   <span className="text-clay opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                 </li>
               </AnimateReveal>
             </ul>
           </div>
           
           <AnimateReveal direction="scale-up" delay={300} duration={1400} className="md:order-1 relative aspect-[4/5] bg-background border border-basalt/5 flex items-center justify-center p-8 overflow-hidden group">
              <div className="absolute inset-x-8 top-1/2 h-[1px] bg-basalt/10 z-10"></div>
              <div className="absolute inset-y-8 left-1/2 w-[1px] bg-basalt/10 z-10"></div>
              <span className="font-sans text-[0.55rem] tracking-[0.2em] font-medium uppercase bg-background/80 backdrop-blur-sm px-4 py-2 text-basalt/80 z-20 shadow-sm">Clinical Application</span>
              <Image src="/rock/clinical_application.png" alt="Clinical Application of AuraStone" fill className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000" />
           </AnimateReveal>
        </div>
      </section>

      {/* The Architecture of Relief / Brutal Typography Layout */}
      <section id="protocol" className="py-32 md:py-48 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 scroll-mt-20 overflow-hidden hover-hover:overflow-visible">
         <AnimateReveal direction="up" delay={100} className="border-t border-basalt/10 pt-8 mb-24 md:mb-32">
           <span className="font-sans text-xs tracking-[0.3em] uppercase text-clay font-bold block mb-4">Precision Sourced Elements</span>
           <h2 className="text-5xl md:text-7xl font-heading text-basalt tracking-tight leading-[1]">The Architecture <br/> of Relief.</h2>
         </AnimateReveal>

         <div className="flex flex-col gap-16 md:gap-32 w-full max-w-4xl ml-auto">
            <AnimateReveal direction="up" delay={200} className="flex flex-col md:flex-row gap-6 md:gap-16 border-t border-basalt/10 pt-10">
               <div className="md:w-1/3">
                  <span className="font-sans text-[0.65rem] tracking-[0.2em] font-medium uppercase text-basalt/40">Phase 01</span>
                  <h3 className="font-heading text-3xl md:text-4xl text-basalt mt-2 md:mt-4 italic">Radiant Depth</h3>
               </div>
               <div className="md:w-2/3">
                  <p className="font-sans text-[0.95rem] md:text-lg text-basalt/80 leading-[1.9] font-medium">Unlike synthetic heating pads that cool in minutes, natural basalt structurally holds core temperatures for up to 45 minutes, delivering a slow, penetrating wave of heat into deep muscle fibers.</p>
               </div>
            </AnimateReveal>

            <AnimateReveal direction="up" delay={300} className="flex flex-col md:flex-row gap-6 md:gap-16 border-t border-basalt/10 pt-10">
               <div className="md:w-1/3">
                  <span className="font-sans text-[0.65rem] tracking-[0.2em] font-medium uppercase text-basalt/40">Phase 02</span>
                  <h3 className="font-heading text-3xl md:text-4xl text-basalt mt-2 md:mt-4 italic">Tactile Silence</h3>
               </div>
               <div className="md:w-2/3">
                  <p className="font-sans text-[0.95rem] md:text-lg text-basalt/80 leading-[1.9] font-medium">Hand-polished continuously until the surface achieves a silken, friction-free finish. When paired with botanical oil, the stone glides over tension points immaculately without pulling the skin.</p>
               </div>
            </AnimateReveal>

            <AnimateReveal direction="up" delay={400} className="flex flex-col md:flex-row gap-6 md:gap-16 border-t border-basalt/10 pt-10 border-b pb-16">
               <div className="md:w-1/3">
                  <span className="font-sans text-[0.65rem] tracking-[0.2em] font-medium uppercase text-basalt/40">Phase 03</span>
                  <h3 className="font-heading text-3xl md:text-4xl text-basalt mt-2 md:mt-4 italic">Gravity Anchor</h3>
               </div>
               <div className="md:w-2/3">
                  <p className="font-sans text-[0.95rem] md:text-lg text-basalt/80 leading-[1.9] font-medium">The sheer density of the stone triggers the autonomic nervous system. The heavy, localized 1.2lb weight forces your respiratory rhythm to downshift naturally, signaling absolute safety to the body.</p>
               </div>
            </AnimateReveal>
         </div>
      </section>

      {/* The Protocol / Dark Room Vibe */}
      <section id="ritual" className="py-32 md:py-48 bg-basalt text-background scroll-mt-0 border-y border-clay/10 overflow-hidden hover-hover:overflow-visible">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
          <div className="lg:col-span-5">
             <AnimateReveal direction="right" delay={100} className="lg:sticky lg:top-40">
               <span className="font-sans text-xs tracking-[0.3em] uppercase text-clay font-bold mb-6 block">The Ritual</span>
               <h2 className="text-5xl md:text-6xl font-heading text-background leading-[1.05] mb-8">
                 A ruthless <br className="hidden md:block"/> end to tension.
               </h2>
               <p className="font-sans text-[0.95rem] text-background/60 leading-[1.9] max-w-sm mb-12">
                 Transform your personal space into clinical spa conditions in three intuitive steps. Accessible immediately out of the box. No screens. No noise. Just gravity and heat.
               </p>
               <a href="#acquire" className="inline-flex items-center gap-4 text-[0.65rem] font-sans tracking-[0.2em] font-bold uppercase text-background hover:text-clay transition-colors group focus-visible:outline-none py-1">
                 Order Your Set
                 <span className="w-8 h-[1px] bg-background group-hover:bg-clay transition-all group-hover:w-12"></span>
               </a>
             </AnimateReveal>
          </div>
          
          <div className="lg:col-span-7">
             <div className="flex flex-col gap-20">
                <AnimateReveal direction="up" delay={200} className="flex gap-8 border-l border-background/20 pl-8 relative">
                   <div className="absolute left-[-2px] top-0 w-1 h-6 bg-clay"></div>
                   <div>
                     <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-background/40 block mb-3 font-bold">Step 01</span>
                     <h3 className="font-heading text-3xl md:text-4xl text-background mb-4">Thermodynamic Charge</h3>
                     <p className="font-sans text-[0.95rem] md:text-lg text-background/70 leading-[1.9] font-light max-w-lg">Submerge the stone in newly boiled water, left to cool for three minutes (approx 130°F). Allow 10 minutes for the basalt matrix to fully absorb the core heat energy.</p>
                   </div>
                </AnimateReveal>

                <AnimateReveal direction="up" delay={350} className="flex gap-8 border-l border-background/20 pl-8">
                   <div>
                     <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-background/40 block mb-3 font-bold">Step 02</span>
                     <h3 className="font-heading text-3xl md:text-4xl text-background mb-4">Botanical Slip</h3>
                     <p className="font-sans text-[0.95rem] md:text-lg text-background/70 leading-[1.9] font-light max-w-lg">Coat the targeted muscle group with a pure grade carrier oil (jojoba or sweet almond). This creates a zero-friction barrier between the thermal surface and your skin.</p>
                   </div>
                </AnimateReveal>

                <AnimateReveal direction="up" delay={500} className="flex gap-8 border-l border-background/20 pl-8 relative border-b pb-12">
                   <div>
                     <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-background/40 block mb-3 font-bold">Step 03</span>
                     <h3 className="font-heading text-3xl md:text-4xl text-background mb-4">Gravitational Release</h3>
                     <p className="font-sans text-[0.95rem] md:text-lg text-background/70 leading-[1.9] font-light max-w-lg">Apply the stone to the neck, shoulders, or spine. Do not push. Use long, excruciatingly slow strokes, letting the weight of the stone provide all the necessary compression.</p>
                   </div>
                </AnimateReveal>
             </div>
          </div>
        </div>
      </section>

      {/* Package Contents */}
      <section className="bg-surface py-24 md:py-40 overflow-hidden hover-hover:overflow-visible">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32">
           <AnimateReveal direction="right" delay={100}>
             <h3 className="font-heading text-4xl md:text-5xl text-basalt mb-8 leading-[1.1]">Every tool required <br/> for the protocol.</h3>
             <p className="font-sans text-[0.95rem] md:text-lg text-basalt/70 leading-[1.9] mb-12 max-w-md">
               We don't sell individual stones. We supply the exact comprehensive protocol required to execute full-body thermal relief. Housed in premium linen for protection and transport.
             </p>
             <div className="space-y-6 max-w-md">
                <div className="flex justify-between items-center border-b border-basalt/10 pb-4">
                  <span className="font-heading text-2xl text-basalt">Large Contour Stones</span>
                  <span className="font-sans text-[0.65rem] uppercase tracking-widest text-basalt/50 font-bold">2 Pieces</span>
                </div>
                <div className="flex justify-between items-center border-b border-basalt/10 pb-4">
                  <span className="font-heading text-2xl text-basalt">Precision Focus Stones</span>
                  <span className="font-sans text-[0.65rem] uppercase tracking-widest text-basalt/50 font-bold">4 Pieces</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="font-heading text-2xl text-basalt">Linen Transport Pouch</span>
                  <span className="font-sans text-[0.65rem] uppercase tracking-widest text-basalt/50 font-bold">1 Item</span>
                </div>
             </div>
           </AnimateReveal>

           <AnimateReveal direction="scale-up" delay={300} className="w-full bg-background border border-basalt/5 aspect-[4/3] flex items-center justify-center p-12 shadow-[0_10px_30px_rgba(24,24,22,0.05)] rounded-[2px] overflow-hidden group relative">
              <div className="text-center transition-transform duration-1000 group-hover:scale-[1.05] z-20">
                 <span className="font-sans text-[0.55rem] tracking-[0.3em] font-medium text-basalt/80 uppercase border border-basalt/10 px-4 py-2 bg-background/80 backdrop-blur-sm shadow-sm">
                   Visual: 6 Stones + Linen Format
                 </span>
              </div>
              <Image src="/rock/package_contents.png" alt="AuraStone Package Contents" fill className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-[2000ms]" />
           </AnimateReveal>
        </div>
      </section>

      {/* Extreme Clarity Checkout */}
      <section id="acquire" className="py-24 md:py-40 bg-background border-y border-basalt/5 scroll-mt-20 overflow-hidden hover-hover:overflow-visible">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
             
             {/* Info block */}
             <AnimateReveal direction="right" delay={100} className="lg:col-span-5 pt-8">
               <span className="font-sans text-xs tracking-[0.3em] uppercase text-clay font-bold mb-6 block">Limited Allocation</span>
               <h2 className="text-4xl md:text-5xl text-basalt font-heading leading-[1.1] mb-6">The AuraStone Set.</h2>
               <p className="font-sans text-[0.95rem] text-basalt/70 leading-[1.9] mb-12">
                 Ready to ship immediately. Individually inspected in our studio for thermal mass integrity and flawless tactile finish.
               </p>
               <div className="space-y-8">
                 <div className="flex gap-4 items-start border-b border-basalt/10 pb-6">
                    <span className="text-clay text-xl leading-none">✓</span>
                    <div>
                      <h4 className="font-sans text-[0.7rem] uppercase tracking-[0.2em] font-bold text-basalt mb-2">Expedited Dispatch</h4>
                      <p className="font-sans text-[0.85rem] leading-relaxed text-basalt/60 font-medium">Orders placed before 2 PM EST ship the same day via trusted carriers.</p>
                    </div>
                 </div>
                 <div className="flex gap-4 items-start">
                    <span className="text-clay text-xl leading-none">✓</span>
                    <div>
                      <h4 className="font-sans text-[0.7rem] uppercase tracking-[0.2em] font-bold text-basalt mb-2">30-Day Guarantee</h4>
                      <p className="font-sans text-[0.85rem] leading-relaxed text-basalt/60 font-medium">If the thermal retention fails your protocol, contact us for an unquestioned return.</p>
                    </div>
                 </div>
               </div>
             </AnimateReveal>

             {/* Functional Checkout */}
             <AnimateReveal direction="up" delay={300} className="lg:col-span-7 bg-surface border border-basalt/10 p-8 md:p-14 w-full shadow-sm">
                <div className="flex justify-between items-end mb-8 border-b border-basalt/10 pb-8">
                  <span className="font-heading text-3xl text-basalt">Complete Set</span>
                  <span className="font-heading text-4xl text-basalt">$129</span>
                </div>
                <ul className="text-[0.9rem] font-sans text-basalt/80 space-y-4 font-bold mb-12">
                  <li className="flex justify-between"><span>Subtotal</span> <span>$129.00</span></li>
                  <li className="flex justify-between text-[#4B6D55]"><span>Expedited Shipping</span> <span>Complimentary</span></li>
                  <li className="flex justify-between font-bold text-basalt pt-4 border-t border-basalt/10 text-lg mt-4"><span>Total USD</span> <span>$129.00</span></li>
                </ul>
                <div className="flex flex-col gap-6">
                  <CheckoutButton />
                  <div className="flex items-center justify-center gap-6 text-[0.65rem] font-sans tracking-widest text-basalt/50 uppercase font-bold">
                     <span className="flex items-center gap-2 border-r border-basalt/10 pr-6">SSL Secure</span>
                     <span className="flex items-center gap-2">Stripe & Apple Pay</span>
                  </div>
                </div>
             </AnimateReveal>

          </div>
        </div>
      </section>

      {/* Refined FAQ */}
      <section id="faq" className="py-24 md:py-40 w-full max-w-3xl mx-auto px-6 md:px-12 text-center scroll-mt-20">
        <AnimateReveal direction="up" delay={100}>
          <h2 className="text-3xl md:text-5xl font-heading text-basalt mb-16">Care & Protocol FAQ</h2>
        </AnimateReveal>

        <div className="space-y-12 text-left">
           <AnimateReveal direction="up" delay={200}>
             <h3 className="font-heading text-2xl text-basalt mb-3">Can I heat the stone in a microwave?</h3>
             <p className="font-sans text-[0.95rem] text-basalt/70 leading-[1.9] font-medium">No. We strictly recommend hot water immersion. Microwaving heats natural minerals unevenly, causing internal stress fractures. Hot water ensures perfectly distributed, safe warmth.</p>
           </AnimateReveal>
           <AnimateReveal direction="up" delay={300} className="border-t border-basalt/10 pt-12">
             <h3 className="font-heading text-2xl text-basalt mb-3">How do I clean the set?</h3>
             <p className="font-sans text-[0.95rem] text-basalt/70 leading-[1.9] font-medium">Wash thoroughly with mild antibacterial soap and warm water, then towel dry. Our clinical-grade polishing process naturally resists absorbing massage carrier oils.</p>
           </AnimateReveal>
           <AnimateReveal direction="up" delay={400} className="border-t border-basalt/10 pt-12">
             <h3 className="font-heading text-2xl text-basalt mb-3">What is the exact weight?</h3>
             <p className="font-sans text-[0.95rem] text-basalt/70 leading-[1.9] font-medium">The large contour stones weigh exactly 1.2 lbs each. This precise density is what allows them to trigger proprioceptive relief without manual pressure.</p>
           </AnimateReveal>
        </div>
      </section>

      {/* Strict Minimal Footer */}
      <footer className="bg-basalt text-background py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-background/10 pt-16">
           <div className="font-heading text-3xl tracking-tight">AuraStone</div>
           <nav className="flex flex-wrap justify-center gap-8 font-sans text-xs tracking-[0.2em] uppercase text-background/60 font-medium">
             <a href="mailto:concierge@aurastone.com" className="hover:text-clay transition-colors focus-visible:outline-none">Contact</a>
             <a href="#faq" className="hover:text-clay transition-colors focus-visible:outline-none">Returns</a>
             <a href="/privacy" className="hover:text-clay transition-colors focus-visible:outline-none">Privacy</a>
           </nav>
           <p className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-background/40 font-bold">
             © 2026 Aurastone.
           </p>
        </div>
      </footer>
    </main>
  );
}
