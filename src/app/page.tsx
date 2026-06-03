"use client";

import { useState, useRef } from "react";
import { motion, Variants, useInView, AnimatePresence } from "framer-motion";
import { Clock, Rocket, CheckCircle2, Check, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isAnnual, setIsAnnual] = useState(true);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setSubscribed(true);
      setTimeout(() => { setSubscribed(false); setEmail(""); }, 3000);
    }
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
  };

  /* ── scroll refs ── */
  const step1Ref = useRef(null);
  const step2Ref = useRef(null);
  const step3Ref = useRef(null);
  const feat1Ref = useRef(null);
  const feat2Ref = useRef(null);
  const feat3Ref = useRef(null);
  const ctaRef   = useRef(null);

  const step1InView = useInView(step1Ref, { once: true, margin: "-8% 0px" });
  const step2InView = useInView(step2Ref, { once: true, margin: "-8% 0px" });
  const step3InView = useInView(step3Ref, { once: true, margin: "-8% 0px" });
  const feat1InView = useInView(feat1Ref, { once: true, margin: "-8% 0px" });
  const feat2InView = useInView(feat2Ref, { once: true, margin: "-8% 0px" });
  const feat3InView = useInView(feat3Ref, { once: true, margin: "-8% 0px" });
  const ctaInView   = useInView(ctaRef,   { once: true, margin: "-8% 0px" });

  return (
    <div className="relative min-h-screen bg-[#f9fafb] text-slate-900 font-sans selection:bg-orange-200">
      <div className="fixed inset-0 bg-dots opacity-40 z-0 pointer-events-none" />

      {/* ── Navbar ── */}
      <header className="fixed top-5 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl px-5 py-3 flex justify-between items-center shadow-[0_2px_16px_rgba(0,0,0,0.07)] border border-gray-200/80">
          <div className="flex items-center gap-2.5 pl-1">
            <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center text-white shadow-sm">
              <Rocket className="w-4 h-4" />
            </div>
            <span className="font-heading font-extrabold text-[1.05rem] text-slate-900 tracking-tight">Post Pilot</span>
          </div>
          <nav className="hidden md:flex items-center gap-0.5">
            {[["How it Works", "#how-it-works"], ["Features", "#features"], ["Pricing", "#pricing"]].map(([label, href]) => (
              <a key={label} href={href} className="text-slate-500 hover:text-slate-900 hover:bg-gray-100 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className="hidden sm:block text-slate-500 hover:text-slate-900 text-sm font-semibold px-2 transition">Log in</a>
            <a href="#early-access" className="inline-flex items-center justify-center h-9 px-5 text-sm font-bold text-white rounded-xl bg-orange-500 hover:bg-orange-600 transition-colors shadow-sm">
              Join waitlist
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col">

        {/* ── Hero ── */}
        <section className="min-h-screen flex items-center pt-36 pb-24">
          <div className="container mx-auto px-6 max-w-5xl w-full">
            <motion.div
              initial="hidden" animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.18 } } }}
              className="max-w-3xl"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 text-sm font-semibold mb-7">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse-ring" />
                AI-powered social publishing — now in beta
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-5xl md:text-[4.5rem] font-black mb-6 tracking-tight text-slate-900 leading-[1.1] font-heading">
                Amplify Reach.{" "}
                <span className="text-orange-500">Automatically.</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-xl text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
                Publish one piece of content to all your social platforms simultaneously. Post Pilot handles formatting, timing, and analytics.
              </motion.p>

              <motion.div variants={fadeUp}>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md">
                  <Input
                    type="email" placeholder="name@company.com" value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl bg-white border-gray-200 text-slate-900 h-12 px-4 focus-visible:ring-orange-400 placeholder:text-slate-400 shadow-sm font-medium"
                  />
                  <Button type="submit" className={`rounded-xl h-12 px-7 font-bold border-0 transition-all shadow-sm shrink-0 ${subscribed ? "bg-emerald-500 hover:bg-emerald-600" : "bg-orange-500 hover:bg-orange-600"} text-white`}>
                    {subscribed ? <><CheckCircle2 className="mr-2 w-4 h-4" />Joined!</> : "Start for Free"}
                  </Button>
                </form>
                <p className="text-sm text-slate-400 mt-3.5 flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5" /> Takes 30 seconds · No credit card required
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how-it-works" className="py-28 bg-white border-t border-gray-200/60 relative z-10">
          <div className="container mx-auto px-6 max-w-5xl">

            {/* Section header */}
            <div className="mb-20">
              <p className="text-orange-500 font-bold tracking-[0.15em] text-xs uppercase mb-4">How it works</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 font-heading leading-[1.1] max-w-lg">
                Simple by design.
              </h2>
            </div>

            {/* Steps — numbered vertical list */}
            <div className="relative flex flex-col">
              {/* Vertical line */}
              <div className="absolute left-[1.85rem] top-0 bottom-0 w-px bg-gray-100 hidden md:block" />

              {[
                {
                  ref: step1Ref, inView: step1InView, num: "01",
                  title: "Connect your networks",
                  desc: "Link Twitter, LinkedIn, Instagram, and Facebook in one click using official OAuth. No passwords stored, ever.",
                },
                {
                  ref: step2Ref, inView: step2InView, num: "02",
                  title: "Draft once, optimize everywhere",
                  desc: "Write your core message once. Our AI adapts tone, length, and hashtags perfectly for each platform automatically.",
                },
                {
                  ref: step3Ref, inView: step3InView, num: "03",
                  title: "Publish and watch it soar",
                  desc: "Go live instantly or schedule per platform. Unified engagement metrics stream in from every channel in real time.",
                },
              ].map(({ ref, inView, num, title, desc }, idx) => (
                <motion.div
                  key={num}
                  ref={ref}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.08 }}
                  className="flex gap-10 md:gap-16 pb-16 last:pb-0"
                >
                  {/* Left — number circle sitting on the vertical line */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className={`w-[3.7rem] h-[3.7rem] rounded-full flex items-center justify-center font-mono font-black text-sm z-10 relative transition-colors ${inView ? "bg-slate-900 text-white" : "bg-gray-100 text-slate-400"}`}>
                      {num}
                    </div>
                  </div>

                  {/* Right — content */}
                  <div className="pt-3 max-w-2xl">
                    <h3 className="text-2xl font-black text-slate-900 mb-3 font-heading leading-snug">{title}</h3>
                    <p className="text-slate-500 font-medium leading-relaxed text-base">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* ── Features ── */}
        <section id="features" className="py-24 relative z-10 border-t border-gray-200/60 bg-[#f9fafb]">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-14">
              <p className="text-orange-500 font-bold tracking-[0.15em] text-xs uppercase mb-4">Platform</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 font-heading">Platform Capabilities</h2>
              <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">A modern toolset designed for efficiency, reliability, and scale.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { ref: feat1Ref, inView: feat1InView, delay: 0,    iconBg: "bg-orange-100", iconColor: "text-orange-500", icon: <Clock className="w-5 h-5" />,  title: "Automated Workflows",   desc: "Write once — our systems deploy concurrently to all connected networks in milliseconds." },
                { ref: feat2Ref, inView: feat2InView, delay: 0.1,  iconBg: "bg-emerald-100",iconColor: "text-emerald-600",icon: <Zap className="w-5 h-5" />,    title: "Signal Optimization",   desc: "ML models pinpoint the exact optimal publish timestamp for maximum audience reach." },
                { ref: feat3Ref, inView: feat3InView, delay: 0.2,  iconBg: "bg-blue-100",   iconColor: "text-blue-600",  icon: <Globe className="w-5 h-5" />,   title: "Unified Telemetry",    desc: "Monitor likes, shares, and engagement across all platforms from one high-performance dashboard." },
              ].map(({ ref, inView, delay, iconBg, iconColor, icon, title, desc }) => (
                <motion.div
                  key={title} ref={ref}
                  initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ delay }}
                  className="bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 rounded-2xl p-7 flex flex-col gap-4"
                >
                  <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center ${iconColor}`}>{icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 font-heading">{title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pricing ── */}
        <section id="pricing" className="py-24 relative z-10 bg-white border-t border-gray-200/60">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-10">
              <p className="text-orange-500 font-bold tracking-[0.15em] text-xs uppercase mb-4">Pricing</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 font-heading">Simple, transparent pricing</h2>
              <p className="text-lg text-slate-500 max-w-xl mx-auto font-medium">Start for free, scale when you're ready. No hidden fees.</p>
            </div>

            {/* Billing toggle */}
            <div className="flex justify-center items-center gap-4 mb-14">
              <span className={`text-sm font-bold transition-colors ${!isAnnual ? "text-slate-900" : "text-slate-400"}`}>Monthly</span>
              <button onClick={() => setIsAnnual(!isAnnual)} className="w-12 h-7 bg-slate-900 rounded-full p-1 relative focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2" aria-label="Toggle billing">
                <motion.div className="w-5 h-5 bg-white rounded-full shadow-sm" animate={{ x: isAnnual ? 20 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
              </button>
              <span className={`text-sm font-bold flex items-center gap-2 transition-colors ${isAnnual ? "text-slate-900" : "text-slate-400"}`}>
                Annually <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-lg text-xs font-black">SAVE 20%</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
              {/* Starter */}
              <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm flex flex-col">
                <div className="mb-7">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 font-heading">Starter</h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-4xl font-black text-slate-900">$0</span>
                    <span className="text-slate-400 font-medium text-sm">/mo</span>
                  </div>
                  <p className="text-slate-500 text-sm mt-3 font-medium leading-relaxed">Perfect for individuals just getting started with multi-posting.</p>
                </div>
                <div className="w-full h-px bg-gray-100 mb-7" />
                <ul className="space-y-3.5 mb-8 flex-1">
                  {["Up to 3 social accounts", "50 posts per month", "Basic analytics"].map(f => (
                    <li key={f} className="flex items-start gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span className="text-slate-600 font-medium text-sm">{f}</span></li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full rounded-xl py-5 font-bold border border-gray-200 text-slate-700 hover:bg-gray-50 h-auto text-sm">Get Started Free</Button>
              </div>

              {/* Professional */}
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-2xl flex flex-col relative ring-2 ring-orange-500/30">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-[11px] font-black tracking-wider uppercase shadow-lg">Most Popular</div>
                <div className="mb-7">
                  <h3 className="text-lg font-bold text-white mb-1 font-heading">Professional</h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <AnimatePresence mode="wait">
                      <motion.span key={isAnnual ? "a" : "m"} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }} className="text-4xl font-black text-white">
                        {isAnnual ? "$29" : "$39"}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-slate-400 font-medium text-sm">/mo</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-3 font-medium leading-relaxed">For serious creators and small teams scaling their reach.</p>
                </div>
                <div className="w-full h-px bg-slate-800 mb-7" />
                <ul className="space-y-3.5 mb-8 flex-1">
                  {["Up to 10 social accounts", "Unlimited posts", "Advanced AI drafting", "Detailed analytics dashboard"].map(f => (
                    <li key={f} className="flex items-start gap-2.5"><Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" /><span className="text-slate-300 font-medium text-sm">{f}</span></li>
                  ))}
                </ul>
                <Button className="w-full rounded-xl py-5 font-bold bg-orange-500 hover:bg-orange-600 text-white h-auto border-0 text-sm shadow-md">Start 14-day Free Trial</Button>
              </div>

              {/* Agency */}
              <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm flex flex-col">
                <div className="mb-7">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 font-heading">Agency</h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <AnimatePresence mode="wait">
                      <motion.span key={isAnnual ? "a" : "m"} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }} className="text-4xl font-black text-slate-900">
                        {isAnnual ? "$99" : "$129"}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-slate-400 font-medium text-sm">/mo</span>
                  </div>
                  <p className="text-slate-500 text-sm mt-3 font-medium leading-relaxed">For agencies managing multiple clients and large audiences.</p>
                </div>
                <div className="w-full h-px bg-gray-100 mb-7" />
                <ul className="space-y-3.5 mb-8 flex-1">
                  {["Unlimited social accounts", "Unlimited posts", "Custom reporting & exports", "Priority 24/7 support"].map(f => (
                    <li key={f} className="flex items-start gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span className="text-slate-600 font-medium text-sm">{f}</span></li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full rounded-xl py-5 font-bold border border-gray-200 text-slate-700 hover:bg-gray-50 h-auto text-sm">Contact Sales</Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section id="early-access" className="py-24 relative z-10 bg-[#f9fafb] border-t border-gray-200/60">
          <div className="container mx-auto px-6 max-w-4xl">
            <motion.div
              ref={ctaRef}
              initial={{ opacity: 0, y: 24 }} animate={ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="bg-white rounded-3xl p-12 md:p-20 text-center border border-gray-200 shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-transparent to-transparent pointer-events-none" />
              <div className="relative z-10">
                <motion.div
                  animate={ctaInView ? { y: [0, -8, 0] } : {}}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-orange-500/30"
                >
                  <Rocket className="w-8 h-8 text-white" />
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-5 font-heading">Ready to amplify?</h2>
                <p className="text-lg text-slate-500 mb-10 max-w-md mx-auto font-medium leading-relaxed">
                  Join thousands of professionals using Post Pilot to scale their social presence.
                </p>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <Input type="email" placeholder="name@company.com" className="rounded-xl bg-white border-gray-200 h-12 px-4 focus-visible:ring-orange-400 font-medium" />
                  <Button type="submit" className="rounded-xl h-12 px-8 font-bold border-0 bg-orange-500 hover:bg-orange-600 text-white shadow-sm shrink-0">Deploy Now</Button>
                </form>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 pt-14 pb-10 bg-white relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 font-heading font-black text-lg text-slate-900 mb-3">
                <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center text-white"><Rocket className="w-4 h-4" /></div>
                Post Pilot
              </div>
              <p className="text-slate-500 text-sm max-w-xs font-medium leading-relaxed">High-performance social media infrastructure. Save time and multiply your output.</p>
            </div>
            {[
              { heading: "Platform", links: ["Infrastructure", "Pricing", "API Documentation"] },
              { heading: "Company",  links: ["About", "Changelog", "Contact"] },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <h4 className="text-slate-900 font-bold mb-3 text-sm">{heading}</h4>
                <ul className="space-y-2.5 text-sm text-slate-500 font-medium">
                  {links.map(l => <li key={l}><a href="#" className="hover:text-orange-500 transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-7 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm gap-4 font-medium">
            <p>© 2026 Post Pilot Inc. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
