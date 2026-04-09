import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Menu, X, Sun, Moon, ChevronDown, Zap, Leaf, TrendingDown, Cloud, Play, Code, Globe, Target, ArrowRight, Heart } from 'lucide-react';

// ============================================================================
// MOCK DATA - Carbon Intensity & Cost Savings
// ============================================================================

const carbonDataByRegion = [
  { region: 'US-East (Virginia)', intensity: 420, cost: 2400, workloads: 12 },
  { region: 'US-West (Oregon)', intensity: 150, cost: 2210, workloads: 8 },
  { region: 'EU-West (Ireland)', intensity: 200, cost: 2290, workloads: 10 },
  { region: 'APAC-Southeast (Singapore)', intensity: 480, cost: 2000, workloads: 6 },
  { region: 'Canada (Central)', intensity: 80, cost: 2181, workloads: 14 },
];

const costSavingsOverTime = [
  { month: 'Jan', traditional: 8400, optimized: 6200, savings: 2200 },
  { month: 'Feb', traditional: 9200, optimized: 6800, savings: 2400 },
  { month: 'Mar', traditional: 9800, optimized: 7100, savings: 2700 },
  { month: 'Apr', traditional: 10200, optimized: 7400, savings: 2800 },
  { month: 'May', traditional: 10800, optimized: 7800, savings: 3000 },
  { month: 'Jun', traditional: 11400, optimized: 8200, savings: 3200 },
];

const energyMixData = [
  { name: 'Wind', value: 35, color: '#10b981' },
  { name: 'Solar', value: 25, color: '#f59e0b' },
  { name: 'Hydro', value: 20, color: '#3b82f6' },
  { name: 'Nuclear', value: 12, color: '#8b5cf6' },
  { name: 'Other', value: 8, color: '#6b7280' },
];

// ============================================================================
// REUSABLE COMPONENTS
// ============================================================================

// Navbar Component
const Navbar = ({ isDark, setIsDark }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isDark ? 'bg-slate-950/80' : 'bg-white/80'} backdrop-blur-md border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-emerald-500" />
            <span className={`text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent`}>
              Carbon Scheduler
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {['About', 'Features', 'Architecture', 'Dashboard', 'Team'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium transition-colors hover:text-emerald-400 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {item}
              </a>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDark(!isDark)} className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}>
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className={`md:hidden pb-4 space-y-2 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
            {['About', 'Features', 'Architecture', 'Dashboard', 'Team'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block px-4 py-2 text-emerald-400 hover:bg-emerald-400/10 rounded-lg" onClick={() => setIsOpen(false)}>
                {item}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = ({ isDark }) => {
  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-16 ${isDark ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950' : 'bg-gradient-to-br from-slate-50 via-white to-emerald-50'}`}>
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-slate-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 inline-block">
          <span className={`px-4 py-2 rounded-full text-sm font-semibold ${isDark ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50' : 'bg-emerald-100 text-emerald-700 border border-emerald-300'}`}>
            🌍 Cloud Sustainability Meets Intelligence
          </span>
        </div>

        <h1 className={`text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Smarter Scheduling for a <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Greener Cloud</span>
        </h1>

        <p className={`text-xl sm:text-2xl mb-8 max-w-3xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          Deploy workloads intelligently across regions based on real-time carbon intensity. Reduce emissions by up to 70%, cut costs by 30%, and optimize latency simultaneously.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-all hover:scale-105 flex items-center justify-center gap-2">
            <Zap className="w-5 h-5" /> Deploy Now
          </button>
          <button className={`px-8 py-4 border-2 border-emerald-500 text-emerald-400 font-bold rounded-lg hover:bg-emerald-500/10 transition-all ${isDark ? 'hover:bg-emerald-500/20' : ''}`}>
            View Demo <ArrowRight className="w-4 h-4 inline ml-2" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className={`p-6 rounded-2xl backdrop-blur-lg ${isDark ? 'bg-white/10 border border-white/20' : 'bg-white/50 border border-white/80'}`}>
            <div className="text-3xl font-bold text-emerald-400 mb-2">70%</div>
            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Carbon Emissions Reduction</p>
          </div>
          <div className={`p-6 rounded-2xl backdrop-blur-lg ${isDark ? 'bg-white/10 border border-white/20' : 'bg-white/50 border border-white/80'}`}>
            <div className="text-3xl font-bold text-teal-400 mb-2">30%</div>
            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Cost Savings</p>
          </div>
          <div className={`p-6 rounded-2xl backdrop-blur-lg ${isDark ? 'bg-white/10 border border-white/20' : 'bg-white/50 border border-white/80'}`}>
            <div className="text-3xl font-bold text-cyan-400 mb-2">50ms</div>
            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Avg. Latency Improvement</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .animate-pulse { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  );
};

// Feature Card Component
const FeatureCard = ({ icon: Icon, title, description, isDark }) => (
  <div className={`group p-6 rounded-2xl backdrop-blur-lg border transition-all hover:scale-105 ${isDark ? 'bg-slate-800/50 border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800/80' : 'bg-white/50 border-white/80 hover:border-emerald-400 hover:bg-white/80'}`}>
    <div className="mb-4 inline-block p-3 rounded-lg bg-gradient-to-br from-emerald-400/20 to-teal-400/20">
      <Icon className="w-6 h-6 text-emerald-400" />
    </div>
    <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
    <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{description}</p>
  </div>
);

// Dashboard Card
const DashboardCard = ({ title, value, unit, trend, isDark, children }) => (
  <div className={`rounded-2xl backdrop-blur-lg border p-6 ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white/50 border-white/80'}`}>
    <div className="flex justify-between items-start mb-4">
      <h3 className={`font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{title}</h3>
      {trend && (
        <span className={`text-sm font-bold flex items-center gap-1 ${trend > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </span>
      )}
    </div>
    {value && (
      <div className="mb-4">
        <div className="text-3xl font-bold text-emerald-400 mb-1">{value}</div>
        <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{unit}</p>
      </div>
    )}
    {children}
  </div>
);

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`transition-colors duration-300 ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
      {/* Navbar */}
      <Navbar isDark={isDark} setIsDark={setIsDark} />

      {/* Hero Section */}
      <HeroSection isDark={isDark} />

      {/* About Section */}
      <section id="about" className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold mb-8 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Why Carbon-Aware Scheduling?
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className={`text-lg mb-6 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Modern cloud infrastructure is responsible for ~3% of global emissions. Our intelligent scheduler makes your workloads follow the sun—literally deploying to regions with the greenest energy sources at any given moment.
              </p>
              <p className={`text-lg mb-6 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                By analyzing real-time carbon intensity data from grid operators worldwide and combining it with cost information, we make intelligent decisions that balance sustainability, expense, and performance.
              </p>
              <div className="space-y-4">
                {[
                  'Real-time carbon data integration',
                  'Multi-region workload orchestration',
                  'FinOps-focused cost optimization',
                  'Zero application refactoring needed'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Leaf className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`relative p-8 rounded-2xl backdrop-blur-lg ${isDark ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30' : 'bg-gradient-to-br from-emerald-100 to-teal-100 border border-emerald-300'}`}>
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800/50' : 'bg-white/50'}`}>
                  <p className="text-sm font-semibold text-emerald-400 mb-2">Traditional Deployment</p>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Deploy to nearest or cheapest region only</p>
                </div>
                <div className={`p-4 rounded-lg ${isDark ? 'bg-slate-800/50' : 'bg-white/50'}`}>
                  <p className="text-sm font-semibold text-teal-400 mb-2">Carbon-Aware Scheduler</p>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Deploy to greenest + cheapest + lowest-latency region simultaneously</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="features" className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              { step: '1', title: 'Monitor', desc: 'Real-time carbon data from grids', icon: Zap },
              { step: '2', title: 'Analyze', desc: 'Compare regions by intensity & cost', icon: Target },
              { step: '3', title: 'Decide', desc: 'AI scheduler optimizes placement', icon: Globe },
              { step: '4', title: 'Deploy', desc: 'Workloads migrate automatically', icon: Cloud }
            ].map((item, i) => (
              <div key={i} className="relative">
                <FeatureCard icon={item.icon} title={item.title} description={item.desc} isDark={isDark} />
                {i < 3 && (
                  <ArrowRight className={`absolute top-1/3 -right-4 w-6 h-6 hidden md:block ${isDark ? 'text-slate-700' : 'text-slate-300'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Architecture Diagram */}
          <div className={`mt-16 p-8 rounded-2xl backdrop-blur-lg ${isDark ? 'bg-slate-800/50 border border-slate-700' : 'bg-white border border-slate-200'}`}>
            <h3 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>System Architecture</h3>
            <svg viewBox="0 0 1200 400" className="w-full h-auto">
              {/* Background grid */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke={isDark ? '#475569' : '#e2e8f0'} strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="1200" height="400" fill="url(#grid)" />

              {/* Data Sources */}
              <circle cx="100" cy="80" r="40" fill="#10b981" opacity="0.8" />
              <text x="100" y="90" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Carbon Grid</text>

              <circle cx="100" cy="320" r="40" fill="#10b981" opacity="0.8" />
              <text x="100" y="330" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Cost API</text>

              {/* Central Scheduler */}
              <rect x="380" y="140" width="160" height="120" rx="10" fill="#0ea5e9" opacity="0.8" stroke="#06b6d4" strokeWidth="2"/>
              <text x="460" y="190" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">K8s Scheduler</text>
              <text x="460" y="210" textAnchor="middle" fill="white" fontSize="12">+ Carbon Logic</text>

              {/* Migration Controller */}
              <rect x="680" y="140" width="160" height="120" rx="10" fill="#8b5cf6" opacity="0.8" stroke="#a78bfa" strokeWidth="2"/>
              <text x="760" y="190" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Migration</text>
              <text x="760" y="210" textAnchor="middle" fill="white" fontSize="12">Controller</text>

              {/* Cloud Regions */}
              <circle cx="1050" cy="80" r="40" fill="#06b6d4" opacity="0.6" />
              <text x="1050" y="90" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">US-West</text>

              <circle cx="1050" cy="200" r="40" fill="#06b6d4" opacity="0.6" />
              <text x="1050" y="210" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">EU-West</text>

              <circle cx="1050" cy="320" r="40" fill="#06b6d4" opacity="0.6" />
              <text x="1050" y="330" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">APAC</text>

              {/* Connection Lines */}
              <line x1="140" y1="100" x2="380" y2="180" stroke={isDark ? '#64748b' : '#cbd5e1'} strokeWidth="2" strokeDasharray="5,5"/>
              <line x1="140" y1="300" x2="380" y2="220" stroke={isDark ? '#64748b' : '#cbd5e1'} strokeWidth="2" strokeDasharray="5,5"/>
              <line x1="540" y1="200" x2="680" y2="200" stroke="#10b981" strokeWidth="2"/>
              <line x1="840" y1="100" x2="1010" y2="80" stroke="#10b981" strokeWidth="2"/>
              <line x1="840" y1="200" x2="1010" y2="200" stroke="#10b981" strokeWidth="2"/>
              <line x1="840" y1="260" x2="1010" y2="320" stroke="#10b981" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Powerful Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Leaf, title: 'Carbon Intelligence', description: 'Real-time carbon intensity data from worldwide grid operators' },
              { icon: TrendingDown, title: 'Cost Optimization', description: 'FinOps-driven pricing analysis across regions' },
              { icon: Zap, title: 'Smart Migration', description: 'Automatic workload migration based on changing conditions' },
              { icon: Globe, title: 'Multi-Region', description: 'Deploy across 50+ cloud regions globally' },
              { icon: Code, title: 'Zero Refactoring', description: 'Works with any Kubernetes cluster seamlessly' },
              { icon: Target, title: 'Latency Aware', description: 'Balances sustainability with application performance' }
            ].map((feat, i) => (
              <FeatureCard key={i} {...feat} isDark={isDark} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Dashboard */}
      <section id="dashboard" className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Live Dashboard
          </h2>
          <p className={`text-center mb-12 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Real-time monitoring of carbon intensity, costs, and workload distribution
          </p>

          {/* Dashboard Tabs */}
          <div className="flex gap-4 mb-8 flex-wrap">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'regions', label: 'Region Analysis' },
              { id: 'energy', label: 'Energy Mix' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-6">
              <DashboardCard title="Cost Savings Over Time" isDark={isDark}>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={costSavingsOverTime}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#475569' : '#e5e7eb'} />
                    <XAxis stroke={isDark ? '#94a3b8' : '#6b7280'} />
                    <YAxis stroke={isDark ? '#94a3b8' : '#6b7280'} />
                    <Tooltip contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#f9fafb', border: `1px solid ${isDark ? '#475569' : '#e5e7eb'}` }} />
                    <Legend />
                    <Bar dataKey="traditional" fill="#ef4444" />
                    <Bar dataKey="optimized" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </DashboardCard>

              <div className="grid gap-6">
                <DashboardCard title="Total Monthly Savings" value="$12,400" unit="USD across all regions" trend={35} isDark={isDark} />
                <DashboardCard title="Avg Carbon Reduction" value="68%" unit="Compared to standard deployment" trend={28} isDark={isDark} />
              </div>
            </div>
          )}

          {activeTab === 'regions' && (
            <div className="grid md:grid-cols-2 gap-6">
              <DashboardCard title="Carbon Intensity by Region" isDark={isDark}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={carbonDataByRegion} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#475569' : '#e5e7eb'} />
                    <XAxis type="number" stroke={isDark ? '#94a3b8' : '#6b7280'} />
                    <YAxis dataKey="region" type="category" width={120} stroke={isDark ? '#94a3b8' : '#6b7280'} fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#f9fafb', border: `1px solid ${isDark ? '#475569' : '#e5e7eb'}` }} />
                    <Bar dataKey="intensity" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </DashboardCard>

              <div className="space-y-6">
                <DashboardCard title="Greenest Region" isDark={isDark}>
                  <div className={`p-4 rounded-lg ${isDark ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-emerald-100 border border-emerald-300'}`}>
                    <p className="font-bold text-emerald-400 mb-1">Canada (Central)</p>
                    <p className={`text-sm mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>80 gCO₂/kWh</p>
                    <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>14 active workloads • Hydro-powered</p>
                  </div>
                </DashboardCard>

                <DashboardCard title="Most Expensive Region" isDark={isDark}>
                  <div className={`p-4 rounded-lg ${isDark ? 'bg-red-500/20 border border-red-500/50' : 'bg-red-100 border border-red-300'}`}>
                    <p className="font-bold text-red-400 mb-1">APAC-Southeast</p>
                    <p className={`text-sm mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>$2,000/month</p>
                    <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>6 active workloads • High demand zone</p>
                  </div>
                </DashboardCard>
              </div>
            </div>
          )}

          {activeTab === 'energy' && (
            <div className="grid md:grid-cols-2 gap-6">
              <DashboardCard title="Renewable Energy Mix (Avg)" isDark={isDark}>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={energyMixData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name} ${value}%`} outerRadius={80} fill="#10b981" dataKey="value">
                      {energyMixData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: isDark ? '#1e293b' : '#f9fafb', border: `1px solid ${isDark ? '#475569' : '#e5e7eb'}` }} />
                  </PieChart>
                </ResponsiveContainer>
              </DashboardCard>

              <div className="space-y-6">
                <DashboardCard title="Energy Sources" isDark={isDark}>
                  <div className="space-y-3">
                    {energyMixData.map((source) => (
                      <div key={source.name}>
                        <div className="flex justify-between items-center mb-2">
                          <p className={`text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{source.name}</p>
                          <p className="text-sm font-bold text-emerald-400">{source.value}%</p>
                        </div>
                        <div className={`h-2 rounded-full ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`} style={{ background: source.color }}>
                          <div style={{ width: `${source.value}%`, height: '100%', backgroundColor: source.color, borderRadius: '9999px' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </DashboardCard>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Tech Stack */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Tech Stack
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { category: 'Orchestration', items: ['Kubernetes', 'Custom Scheduler', 'etcd'] },
              { category: 'Data Sources', items: ['Carbon.txt API', 'AWS APIs', 'Google Cloud APIs', 'ElectricityMaps'] },
              { category: 'Monitoring', items: ['Prometheus', 'Grafana', 'Jaeger', 'OpenTelemetry'] },
              { category: 'Infrastructure', items: ['Terraform', 'Helm', 'GitOps', 'ArgoCD'] }
            ].map((stack, i) => (
              <div key={i} className={`p-6 rounded-2xl backdrop-blur-lg ${isDark ? 'bg-slate-800/50 border border-slate-700' : 'bg-white/50 border border-white/80'}`}>
                <h3 className={`font-bold mb-4 text-emerald-400`}>{stack.category}</h3>
                <ul className="space-y-2">
                  {stack.items.map((item, j) => (
                    <li key={j} className={`text-sm flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold mb-12 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            See It In Action
          </h2>

          <div className={`relative overflow-hidden rounded-2xl backdrop-blur-lg border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className={`p-8 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden group">
                {/* Animated background */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-cyan-500/10 animate-pulse"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <div className={`mb-4 inline-block p-4 rounded-full ${isDark ? 'bg-emerald-500/20' : 'bg-emerald-100'}`}>
                    <Play className="w-8 h-8 text-emerald-400" />
                  </div>
                  <p className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Interactive Simulation</p>
                  <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Watch workloads migrate in real-time</p>
                </div>

                <style jsx>{`
                  @keyframes pulse {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                  }
                `}</style>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { title: 'Real-time Migration', desc: 'See workloads move to greenest regions' },
              { title: 'Cost Tracking', desc: 'Monitor savings across regions' },
              { title: 'Carbon Impact', desc: 'Track emissions reduction' }
            ].map((item, i) => (
              <div key={i} className={`p-6 rounded-2xl text-center ${isDark ? 'bg-slate-800/30 border border-slate-700' : 'bg-slate-50 border border-slate-200'}`}>
                <h3 className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl md:text-5xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Built by Cloud Innovators
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Alex Chen', role: 'Cloud Architect', bio: 'Led infrastructure modernization at scale' },
              { name: 'Emma Rodriguez', role: 'ML Engineer', bio: 'Expert in predictive optimization algorithms' },
              { name: 'James Wilson', role: 'DevOps Lead', bio: 'Kubernetes & cloud operations specialist' }
            ].map((member, i) => (
              <div key={i} className={`text-center p-6 rounded-2xl backdrop-blur-lg ${isDark ? 'bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50' : 'bg-white/50 border border-white/80 hover:border-emerald-400'} transition-all`}>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 mx-auto mb-4 flex items-center justify-center">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h3 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{member.name}</h3>
                <p className="text-emerald-400 font-semibold mb-3">{member.role}</p>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Ready to Go Green?
          </h2>
          <p className={`text-xl mb-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Join forward-thinking organizations optimizing for sustainability, cost, and performance.
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-all hover:scale-105 mb-6">
            Start Free Trial
          </button>
          <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
            No credit card required • 14-day free trial • Full feature access
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${isDark ? 'bg-slate-950 border-t border-slate-800' : 'bg-slate-50 border-t border-slate-200'} py-12 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Product</h4>
              <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {['Features', 'Pricing', 'Security', 'Roadmap'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-emerald-400 transition">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Resources</h4>
              <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {['Docs', 'API', 'Blog', 'Community'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-emerald-400 transition">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Company</h4>
              <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-emerald-400 transition">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Legal</h4>
              <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {['Privacy', 'Terms', 'Cookies', 'License'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-emerald-400 transition">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`border-t ${isDark ? 'border-slate-800' : 'border-slate-200'} pt-8 flex flex-col md:flex-row justify-between items-center`}>
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Leaf className="w-5 h-5 text-emerald-500" />
              <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Carbon Scheduler</p>
            </div>
            <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>
              © 2024 Carbon-Aware Computing. Making clouds greener, one workload at a time. 🌱
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
