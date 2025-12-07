import React, { useState, useEffect, useRef } from 'react';
import { Mail, Globe, Server, Lock, Activity, ArrowUpRight } from 'lucide-react';
import ChatWidget from './components/ChatWidget';
import FinancialBackground from './components/FinancialBackground';

// Set the target launch date here to control the countdown
// Currently set to 30 days from now for demonstration
const TARGET_DATE = new Date();
TARGET_DATE.setDate(TARGET_DATE.getDate() + 30); 

const App: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [daysRemaining, setDaysRemaining] = useState(30);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Optimized Mouse movement logic (Direct DOM manipulation to avoid re-renders)
    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(800px circle at ${e.clientX}px ${e.clientY}px, rgba(16, 185, 129, 0.06), transparent 40%)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Days remaining logic
    const calculateDays = () => {
      const now = new Date().getTime();
      const distance = TARGET_DATE.getTime() - now;
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      setDaysRemaining(days > 0 ? days : 0);
    };

    calculateDays();
    // Optional: Update every minute to keep it fresh if the user leaves the tab open
    const timer = setInterval(calculateDays, 60000); 

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timer);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setTimeout(() => {
        setSubscribed(true);
        setEmail('');
      }, 800);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* --- NEW FINANCIAL BACKGROUND --- */}
      <FinancialBackground />

      {/* Ambient Mouse Spotlight (Overlay on top of background) */}
      <div 
        ref={spotlightRef}
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at 50% 50%, rgba(16, 185, 129, 0.06), transparent 40%)`
        }}
      />

      {/* --- NAVIGATION --- */}
      <nav className="relative z-20 w-full px-6 py-8 flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo Image */}
        <div className="flex items-center group cursor-default">
           <img 
             src="https://res.cloudinary.com/elementary-media/image/upload/v1764179348/Vertex1_Logo_PRIMARY_WHITE_on_transparent_BG_rdudof.png" 
             alt="Vertex 1 Brokers" 
             className="h-20 md:h-[90px] w-auto object-contain drop-shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all group-hover:drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]"
           />
        </div>

        <a 
          href="mailto:contact@vertex1brokers.com" 
          className="group relative px-5 py-2 overflow-hidden rounded-lg bg-slate-800/50 border border-slate-700/50 text-slate-300 transition-all hover:text-white hover:border-emerald-500/50"
        >
          <div className="absolute inset-0 w-0 bg-emerald-500/10 transition-all duration-[250ms] ease-out group-hover:w-full"></div>
          <div className="relative flex items-center gap-2 text-sm font-medium">
            <Mail className="w-4 h-4" />
            <span>Contact Us</span>
          </div>
        </a>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 relative z-20 flex flex-col items-center justify-center px-6 text-center max-w-6xl mx-auto w-full pb-32 mt-16">
        
        {/* COMING SOON OVERLAY LABEL - Moved to background with Z-index fix */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none opacity-[0.03] z-0">
            <h1 className="text-[120px] md:text-[220px] font-black text-white leading-none tracking-tighter">
                COMING<br/>SOON
            </h1>
        </div>

        {/* Animated Badge - Added relative z-10 */}
        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-950/30 border border-amber-500/30 backdrop-blur-md mb-8 animate-[slideUp_0.8s_ease-out_forwards]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="text-xs font-bold text-amber-400 tracking-wider uppercase">System Upgrade in Progress</span>
        </div>

        {/* Hero Text - Added relative z-10 */}
        <h2 className="relative z-10 text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-tight animate-[slideUp_0.8s_ease-out_0.2s_forwards] opacity-0">
          Rebuilding the<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400">
             Standard of Trading
          </span>
        </h2>
        
        {/* Subtext - Added relative z-10 */}
        <p className="relative z-10 text-lg md:text-xl text-slate-400 max-w-2xl mb-12 animate-[slideUp_0.8s_ease-out_0.4s_forwards] opacity-0 leading-relaxed font-light">
          Vertex 1 is temporarily offline while we deploy our new ultra-low latency execution engine. We are crafting a superior trading environment for the future.
        </p>

        {/* Feature Cards - Added relative z-10 */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-16 animate-[slideUp_0.8s_ease-out_0.6s_forwards] opacity-0">
          {[
            { icon: Server, title: "Infrastructure", desc: "Migrating to Tier-4 Equinix data centers." },
            { icon: Lock, title: "Enhanced Security", desc: "Implementing quantum-resistant encryption." },
            { icon: Activity, title: "Market Depth", desc: "Aggregating liquidity from 12+ top-tier banks." }
          ].map((feature, idx) => (
            <div key={idx} className="group relative p-6 glass-panel rounded-2xl text-left hover:-translate-y-2 transition-transform duration-300 border border-slate-800 hover:border-emerald-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="w-12 h-12 bg-slate-900/80 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors border border-slate-800">
                <feature.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Email Capture - Already has z-30 but keeping context */}
        <div className="w-full max-w-lg animate-[slideUp_0.8s_ease-out_0.8s_forwards] opacity-0 relative z-30">
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl blur opacity-20 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative flex p-1.5 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for re-launch updates"
                  className="flex-1 bg-transparent text-white placeholder-slate-600 px-4 py-3 outline-none"
                  required
                />
                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-lg font-bold transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/20"
                >
                  Notify Me
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            <div className="glass-panel border-emerald-500/30 px-8 py-6 rounded-xl flex items-center justify-center gap-4 animate-fade-in bg-emerald-950/20">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/20">
                 <Globe className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-white">Notification Set</h3>
                <p className="text-sm text-slate-400">You will be the first to know when Vertex 1 returns.</p>
              </div>
            </div>
          )}
        </div>

      </main>

      {/* --- FOOTER & PROGRESS BAR --- */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-t border-slate-800/50">
        {/* Progress Bar Container */}
        <div className="w-full h-1 bg-slate-900 relative">
            <div className="absolute top-0 left-0 h-full bg-emerald-500 shadow-[0_0_10px_#10b981] w-[82%]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-xs text-slate-400">
           <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                 <span className="font-mono text-emerald-400 uppercase tracking-wide">PLATFORM UPGRADE STATUS: 82%</span>
              </div>
              <span className="hidden md:inline text-slate-600">|</span>
              <span className="hidden md:inline font-mono uppercase">EST. COMPLETION: {daysRemaining} DAYS</span>
           </div>
           
           <div className="flex gap-6 opacity-60 hover:opacity-100 transition-opacity">
            <span className="cursor-pointer hover:text-white">Vertex 1 Brokers &copy; 2025</span>
           </div>
        </div>
      </footer>

      {/* Chat Widget Overlay */}
      <ChatWidget />
    </div>
  );
};

export default App;