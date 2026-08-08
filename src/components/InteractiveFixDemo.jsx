import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertOctagon, 
  Copy, 
  Check, 
  Play, 
  Shield, 
  Zap, 
  MapPin, 
  Camera, 
  Droplets, 
  PlugZap, 
  Thermometer, 
  Wrench
} from 'lucide-react';

const SCENARIOS = [
  {
    id: 'water-leak',
    icon: Droplets,
    title: 'Water Leakage — Lobby Ceiling',
    category: 'Plumbing',
    location: 'Main Building • 2F East Wing',
    priority: 'P1',
    sla: '4 hours',
    report: '"Water is dripping from ceiling tiles above the reception desk."',
    evidence: 'photo_leak_lobby.jpg • moisture detected in 3 ceiling tiles',
    analysis: 'AI detected moisture patterns and water damage in the photo, classified the issue as an urgent plumbing leak, and flagged the risk of ceiling collapse and electrical contact.',
    action: 'Assigned: J. Alvarez (Plumbing) • Water supply shut off • ETA 35 min',
    resolved: 'WO-4821 closed • leak stopped • ceiling tiles scheduled for replacement',
    benchmark: 'Triage in 1.2s • SLA Met (3h 12m)'
  },
  {
    id: 'electrical-hazard',
    icon: PlugZap,
    title: 'Electrical Hazard — Exposed Wiring',
    category: 'Electrical',
    location: 'Warehouse B • Storage Aisle 7',
    priority: 'P0',
    sla: '1 hour',
    report: '"Exposed live wiring near floor level, staff walking past."',
    evidence: 'photo_wiring_b7.jpg • AI flagged burn marks & exposed conductors',
    analysis: 'Detected exposed energized conductors with heat signature, classified as a critical safety hazard, and recommended immediate area shutdown.',
    action: 'Assigned: M. Chen (Electrician) • Area barricaded • ETA 20 min',
    resolved: 'WO-4755 closed • circuit isolated & re-terminated safely',
    benchmark: 'Triage in 0.9s • Auto-escalated to Supervisor'
  },
  {
    id: 'hvac-down',
    icon: Thermometer,
    title: 'HVAC Failure — Server Room',
    category: 'HVAC / Critical',
    location: 'Data Center • Rack Row C',
    priority: 'P1',
    sla: '2 hours',
    report: '"Server room temperature climbing past threshold, AC unit offline."',
    evidence: 'temp_sensor_rack_c • 31.4°C and rising',
    analysis: 'Cross-referenced sensor telemetry with the report, identified compressor fault as the root cause, and prioritized to protect critical infrastructure.',
    action: 'Assigned: R. Santos (HVAC) • Spare unit staged • ETA 25 min',
    resolved: 'WO-4633 closed • compressor replaced • temp back to 21°C',
    benchmark: 'Triage in 1.5s • SLA Met (1h 48m)'
  },
  {
    id: 'clogged-drain',
    icon: Wrench,
    title: 'Clogged Drain — Restroom Block',
    category: 'Maintenance',
    location: 'Admin Wing • Floor 1',
    priority: 'P3',
    sla: '24 hours',
    report: '"Restroom floor drain is blocked and water is pooling."',
    evidence: 'photo_drain_a1.jpg • standing water detected',
    analysis: 'Classified as routine maintenance, matched to the existing AMC schedule, and queued without disturbing higher-priority work.',
    action: 'Assigned: Facilities Crew • Routine dispatch',
    resolved: 'WO-4711 closed • drain cleared • disinfected',
    benchmark: 'Triage in 2.0s • Auto-scheduled'
  }
];

export default function InteractiveFixDemo() {
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState([]);

  const handleSelectScenario = (scenario) => {
    setSelectedScenario(scenario);
    setIsFixed(false);
    setIsRunning(false);
    setLogs([]);
  };

  const handleRunRepair = () => {
    setIsRunning(true);
    setIsFixed(false);
    setLogs(['[00:01] 🔍 Analyzing photo & text evidence...']);

    setTimeout(() => {
      setLogs((prev) => [...prev, `[00:02] 🧠 Classified: ${selectedScenario.category} • Priority ${selectedScenario.priority}`]);
    }, 800);

    setTimeout(() => {
      setLogs((prev) => [...prev, '[00:03] ⚡ Technician dispatched • SLA clock started']);
    }, 1600);

    setTimeout(() => {
      setLogs((prev) => [...prev, '[00:04] ✅ Work order resolved • Photo verification passed']);
      setIsRunning(false);
      setIsFixed(true);
    }, 2400);
  };

  const handleCopy = () => {
    const summary = `${selectedScenario.analysis}\n\n${selectedScenario.action}\n\n${selectedScenario.resolved}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-[#080C14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Sandbox
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Experience FixFlow AI in Action
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Select a facility issue below and watch FixFlow AI triage, prioritize, dispatch, and track resolution in real time.
          </p>
        </div>

        {/* Interactive Workspace Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar: Issue Selectors */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
              Select Issue Scenario
            </h3>

            {SCENARIOS.map((scenario) => {
              const active = scenario.id === selectedScenario.id;
              const Icon = scenario.icon;
              return (
                <button
                  key={scenario.id}
                  onClick={() => handleSelectScenario(scenario)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 border flex flex-col gap-1.5 ${
                    active
                      ? 'bg-emerald-950/30 border-emerald-500/50 text-white shadow-lg shadow-emerald-500/10'
                      : 'glass-card text-slate-300 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${active ? 'text-emerald-400' : 'text-slate-400'}`} />
                      {scenario.title}
                    </span>
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                      active ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-white/5 text-slate-400 border-white/10'
                    }`}>
                      {scenario.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1 font-mono flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {scenario.location}
                  </p>
                </button>
              );
            })}

            {/* AI Capability Banner */}
            <div className="p-4 rounded-xl glass-panel border border-emerald-500/20 mt-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <Shield className="w-4 h-4" /> Multi-Channel Intake
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Report via mobile app, WhatsApp, email, or web portal — photos, voice notes, and text. Offline reports sync automatically.
              </p>
            </div>
          </div>

          {/* Right Main Dispatch & Resolution Pane */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Action Bar Header */}
            <div className="glass-panel p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  Location: <span className="text-white font-semibold">{selectedScenario.location}</span>
                </span>
                <p className="text-xs text-rose-400 font-mono mt-1 flex items-center gap-1">
                  <AlertOctagon className="w-3.5 h-3.5" />
                  Priority {selectedScenario.priority} • SLA {selectedScenario.sla}
                </p>
              </div>

              <button
                onClick={handleRunRepair}
                disabled={isRunning}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-md ${
                  isRunning
                    ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-black hover:shadow-emerald-500/25 hover:scale-[1.02]'
                }`}
              >
                {isRunning ? (
                  <>
                    <Zap className="w-4 h-4 animate-spin text-emerald-400" /> AI Triage & Dispatch...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-black" /> Run FixFlow AI
                  </>
                )}
              </button>
            </div>

            {/* Report & Resolution Display Pane */}
            <div className="rounded-xl border border-white/10 overflow-hidden bg-slate-950 shadow-2xl">
              
              {/* Tabs / Status */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/80 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-4 text-slate-400">
                  <span className="text-slate-200 font-semibold flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-emerald-400" /> Issue Report & Resolution
                  </span>
                </div>

                {isFixed && (
                  <button
                    onClick={handleCopy}
                    className="text-slate-400 hover:text-white flex items-center gap-1 text-xs transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Action Plan'}</span>
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="p-4 space-y-4 font-mono text-xs overflow-x-auto min-h-[220px]">
                
                {/* Original Report Snippet */}
                <div>
                  <div className="text-[11px] text-rose-400 mb-1 font-sans flex items-center gap-1">
                    <span>— Reported Issue ({selectedScenario.category})</span>
                  </div>
                  <pre className="p-3 rounded bg-rose-950/20 border border-rose-500/20 text-rose-200 leading-relaxed">
                    {selectedScenario.report}
                    {`\n[📷] ${selectedScenario.evidence}`}
                  </pre>
                </div>

                {/* FixFlow AI Action Plan */}
                {isFixed && (
                  <div className="animate-fadeIn">
                    <div className="text-[11px] text-emerald-400 mb-1 font-sans flex items-center gap-1">
                      <span>+ FixFlow AI Action Plan</span>
                    </div>
                    <pre className="p-3 rounded bg-emerald-950/30 border border-emerald-500/40 text-emerald-200 leading-relaxed font-semibold">
                      {`${selectedScenario.analysis}\n\n→ ${selectedScenario.action}\n→ ${selectedScenario.resolved}`}
                    </pre>

                    {/* Explanation */}
                    <div className="mt-3 p-3 rounded bg-slate-900/90 border border-white/10 text-slate-300 font-sans text-xs flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-white block mb-0.5">AI Analysis & Decision:</span>
                        <p className="text-slate-400 text-xs">{selectedScenario.analysis}</p>
                        <span className="inline-block mt-2 text-[10px] text-cyan-400 font-mono">
                          ⚡ {selectedScenario.benchmark}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Terminal Logs Footer */}
              {logs.length > 0 && (
                <div className="p-3 bg-slate-900 border-t border-white/10 text-[11px] font-mono space-y-1 text-slate-400">
                  {logs.map((log, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                      <span className="text-slate-500">{log}</span>
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
