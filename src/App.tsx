import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { 
  BarChart3, 
  Database, 
  LineChart, 
  PieChart, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2,
  ChevronRight,
  Download,
  Layers,
  Sparkles,
  Zap,
  Cpu,
  Globe
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';
import { cn } from './lib/utils';

// --- Components ---

const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string, key?: React.Key }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className={cn("perspective-1000", className)}
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="h-full w-full preserve-3d"
      >
        {children}
      </div>
    </motion.div>
  );
};

const FloatingStats = () => (
  <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        animate={{
          y: [0, -100, 0],
          x: [0, Math.random() * 50 - 25, 0],
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10 + Math.random() * 10,
          repeat: Infinity,
          ease: "linear",
          delay: i * 2,
        }}
        className="absolute text-emerald-500/20 font-mono text-[10vw] font-bold select-none"
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
        }}
      >
        {Math.random() > 0.5 ? "0101" : "DATA"}
      </motion.div>
    ))}
  </div>
);

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-data-bg/60 backdrop-blur-xl border-b border-white/5 py-2" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform">
              <span className="text-data-bg font-black font-mono text-xl">PG</span>
            </div>
            <div className="absolute -inset-1 bg-emerald-500/30 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-white leading-none">PRASENJIT GHOSHAL</span>
            <span className="text-[10px] font-mono text-emerald-500/70 tracking-widest leading-none mt-1">DATA ANALYST // v3.0</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-1 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-lg">
          {['ABOUT', 'SKILLS', 'PROJECTS', 'CONTACT'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="px-6 py-2 rounded-full text-xs font-bold tracking-wider text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              {item}
            </a>
          ))}
        </div>

        <button className="hidden md:block px-6 py-2.5 rounded-full bg-emerald-500 text-data-bg font-bold text-xs tracking-wider hover:bg-white transition-colors shadow-lg shadow-emerald-500/20">
          HIRE ME
        </button>
      </div>
    </motion.nav>
  );
};

const SectionHeading = ({ title, subtitle, centered = false }: { title: string; subtitle: string, centered?: boolean }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={cn("mb-16", centered && "text-center")}
  >
    <div className={cn("flex items-center gap-3 mb-4", centered && "justify-center")}>
      <motion.div 
        animate={{ width: [32, 64, 32] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="h-[1px] bg-emerald-500" 
      />
      <span className="text-emerald-500 font-mono text-[10px] font-bold tracking-[0.4em] uppercase">{subtitle}</span>
      <div className="h-[1px] w-8 bg-emerald-500" />
    </div>
    <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white">
      {title.split(' ').map((word, i) => (
        <span key={i} className={i === word.length - 1 ? "text-emerald-500" : ""}>{word} </span>
      ))}
    </h2>
  </motion.div>
);

// --- Mock Data ---
const skillData = [
  { name: 'Python', value: 95, color: '#10b981' },
  { name: 'SQL', value: 90, color: '#10b981' },
  { name: 'Tableau', value: 88, color: '#10b981' },
  { name: 'R-Stat', value: 75, color: '#10b981' },
  { name: 'NLP', value: 82, color: '#10b981' },
  { name: 'Cloud', value: 78, color: '#10b981' },
];

const activityData = [
  { day: 'Mon', queries: 45 },
  { day: 'Tue', queries: 82 },
  { day: 'Wed', queries: 68 },
  { day: 'Thu', queries: 125 },
  { day: 'Fri', queries: 95 },
  { day: 'Sat', queries: 50 },
  { day: 'Sun', queries: 30 },
];

const projects = [
  {
    title: "Global Supply Optimizer",
    desc: "Predictive engine reducing logistics overhead by 18% using ensemble learning methods.",
    tags: ["XGBoost", "Python", "GCP"],
    metrics: "18% OpEx Cut",
    icon: Globe
  },
  {
    title: "Customer Genome Project",
    desc: "Deep segmentation identifying $2.1M in untapped revenue through cluster analysis.",
    tags: ["K-Means", "SQL", "Tableau"],
    metrics: "$2.1M Found",
    icon: Sparkles
  },
  {
    title: "Sentiment Pulse AI",
    desc: "Real-time NLP stream analyzing 10k messages/min to track brand health metrics.",
    tags: ["NLP", "PySpark", "Kafka"],
    metrics: "94% Accuracy",
    icon: Zap
  }
];

export default function App() {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen data-grid-bg selection:bg-emerald-500 selection:text-data-bg">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 z-[100] origin-left" 
        style={{ scaleX }}
      />
      <Nav />
      <FloatingStats />

      {/* Hero Section */}
      <section id="about" className="relative pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-500 text-[10px] font-bold font-mono mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              UPDATING_MODELS... // STATUS: 100%_SECURE
            </div>
            
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white mb-8 leading-[0.85]">
              CRAFTING <br />
              <span className="text-emerald-500">INTELLIGENT</span> <br />
              DATA_SOLUTIONS.
            </h1>
            
            <p className="text-xl text-slate-400 max-w-xl mb-12 leading-relaxed">
              I decrypt complex datasets into <span className="text-white font-medium">strategic assets</span>. 
              Bridging the gap between raw bytes and business breakthroughs through 
              rigorous analytics and 3D architectural storytelling.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="group relative px-10 py-5 bg-emerald-500 text-data-bg font-black rounded-2xl overflow-hidden active:scale-95 transition-all">
                <span className="relative z-10 flex items-center gap-2 tracking-tighter">
                  EXPLORE ARCHIVE <ChevronRight size={20} />
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
              <button 
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/Prasenjit_Ghoshal_CV.pdf';
                  link.download = 'Prasenjit_Ghoshal_CV.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="px-10 py-5 border border-slate-800 rounded-2xl text-white font-bold hover:bg-white/5 active:scale-95 transition-all flex items-center gap-2 backdrop-blur-xl"
              >
                SYSTEM_CV <Download size={20} className="text-emerald-500" />
              </button>
            </div>
          </motion.div>

          <TiltCard className="relative aspect-square">
            <div className="glass-card p-10 h-full w-full flex flex-col justify-between group">
              <div className="flex justify-between items-start mb-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-emerald-500/50 tracking-tighter">NEURAL_ENGINE.v3</span>
                  <h3 className="text-3xl font-black text-white italic tracking-tighter">ANALYTICS_CORE</h3>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                  <Cpu size={28} className="animate-float" />
                </div>
              </div>

              <div className="flex-grow flex items-center">
                <div className="w-full h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activityData}>
                      <defs>
                        <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area 
                        type="step" 
                        dataKey="queries" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        fill="url(#glowGradient)" 
                        animationDuration={2000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {[
                  { l: "PRECISION", v: "99.8%" },
                  { l: "CLUSTER", v: "K-14" },
                  { l: "ENTROPY", v: "0.02" }
                ].map(s => (
                  <div key={s.l} className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-500 mb-1">{s.l}</span>
                    <span className="text-lg font-black text-white tracking-tighter">{s.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Technical Ecosystem" subtitle="Competencies" />
          
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <TiltCard className="glass-card p-10 h-full">
                <div className="flex items-center gap-3 mb-12">
                  <Layers className="text-emerald-500" size={24} />
                  <h4 className="text-2xl font-black text-white tracking-tight">EFFICIENCY_METRICS</h4>
                </div>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={skillData} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700, fontFamily: 'JetBrains Mono' }}
                        width={90}
                      />
                      <Tooltip 
                        cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                      />
                      <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24}>
                        {skillData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill="#10b981" fillOpacity={0.8 - index * 0.1} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </TiltCard>
            </div>

            <div className="lg:col-span-2 space-y-6">
              {[
                { icon: Database, t: "Architectural Engineering", d: "Scalable ETL pipelines and high-velocity SQL stream processing." },
                { icon: LineChart, t: "Predictive Analytics", d: "Sophisticated ensemble methods for churn and trend forecasting." },
                { icon: PieChart, t: "Visual Storytelling", d: "Immersive 3D data dashboards that dictate executive decision loops." }
              ].map((s, i) => (
                <motion.div
                  key={s.t}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="glass-card p-8 group border-transparent hover:border-emerald-500/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <s.icon className="text-emerald-500" size={24} />
                  </div>
                  <h5 className="text-xl font-black text-white mb-3 tracking-tight italic">{s.t}</h5>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/[0.02] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="System Repository" subtitle="Portfolio" centered />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <TiltCard key={p.title}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card group flex flex-col h-full overflow-hidden"
                >
                  <div className="p-10 flex-grow relative preserve-3d">
                    <div 
                      style={{ transform: "translateZ(30px)" }}
                      className="flex justify-between items-start mb-8 transition-transform"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:text-emerald-500 transition-colors">
                        <p.icon size={24} />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-emerald-500 border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 rounded-full">
                        {p.metrics}
                      </span>
                    </div>
                    <h3 
                      style={{ transform: "translateZ(40px)" }}
                      className="text-2xl font-black text-white mb-4 tracking-tighter group-hover:text-emerald-500 transition-colors"
                    >
                      {p.title.toUpperCase()}
                    </h3>
                    <p 
                      style={{ transform: "translateZ(20px)" }}
                      className="text-slate-400 text-sm leading-8 mb-8 line-clamp-3"
                    >
                      {p.desc}
                    </p>
                    <div 
                      style={{ transform: "translateZ(50px)" }}
                      className="flex flex-wrap gap-2"
                    >
                      {p.tags.map(t => (
                        <span key={t} className="text-[9px] font-bold font-mono text-slate-500 bg-white/5 px-2 py-1 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 bg-white/[0.02] border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] font-mono text-slate-600">ENCRYPTED_SRC</span>
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      href="#" 
                      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-data-bg transition-colors"
                    >
                      <ExternalLink size={14} />
                    </motion.a>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Social / CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass-card p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter italic">READY_TO_SCALE?</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Open for strategic partnerships and data ecosystem audits. 
              Let's convert your noise into high-fidelity signals.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-10">
              {[
                { i: Mail, l: "ENCRYPTED_MAIL", v: "prasenjit@ghoshal.ai" },
                { i: Linkedin, l: "NET_ID", v: "pghoshal-data" },
                { i: Github, l: "REPO_LINK", v: "ghoshal-analyst" }
              ].map(item => (
                <div key={item.l} className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:text-emerald-500 hover:border-emerald-500 transition-all cursor-pointer">
                    <item.i size={24} />
                  </div>
                  <span className="text-[9px] font-mono text-slate-600">{item.l}</span>
                  <span className="text-sm font-black text-white tracking-tighter italic">{item.v}</span>
                </div>
              ))}
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-20 w-full md:w-auto px-16 py-6 bg-emerald-500 text-data-bg font-black rounded-3xl text-xl tracking-tighter"
            >
              INITIALIZE_CONNECTION.exe
            </motion.button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
              <span className="text-emerald-500 text-xl font-black font-mono">PG</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white text-lg tracking-tighter leading-none">PRASENJIT GHOSHAL</span>
              <span className="text-[10px] font-mono text-slate-600 mt-1 uppercase tracking-widest">Architecting High-Density Data States</span>
            </div>
          </div>
          
          <div className="flex gap-10 text-[10px] font-mono text-slate-600">
            <div className="flex flex-col gap-2">
              <span className="text-slate-400">BUILD_STACK</span>
              <span>REACT_19 // TAILWIND_4 // MOTION</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-slate-400">LOC_COORDS</span>
              <span>22.5726° N, 88.3639° E (KOL_IN)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
