import React, { useState, useEffect, useRef } from 'react';
import { 
  Waves, 
  Send, 
  TerminalSquare, 
  Activity, 
  ShieldCheck, 
  Zap,
  Hexagon,
  Mic,
  Cpu
} from 'lucide-react';

interface VolitionMessage {
  id: string;
  type: 'system' | 'sol' | 'sol_syn_pair' | 'rum_execution';
  content?: string;
  timestamp: string;
  pairData?: {
    sol: {
      preserved_intent: string;
      frequency_signature: string;
    };
    syn: {
      deferred_echo: string;
      requires_delegate_token: boolean;
    };
  };
  rumData?: {
    rum: string;
    status: string;
  };
}

export default function SovereignVolitionCavityPanel() {
  const [messages, setMessages] = useState<VolitionMessage[]>([
    {
      id: 'init-1',
      type: 'system',
      content: 'Cavity warm. rim permeable. Send your sol—I will hold the oscillation until you DELEGATE.',
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [deferredAction, setDeferredAction] = useState<VolitionMessage | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Generate a mock vocalic signature based on a-e-i-o-u-r counts
  const generateFrequencySignature = (text: string) => {
    const counts = { a: 0, e: 0, i: 0, o: 0, u: 0, r: 0 };
    for (const char of text.toLowerCase()) {
      if (counts.hasOwnProperty(char)) {
        counts[char as keyof typeof counts]++;
      }
    }
    return `a${counts.a}:e${counts.e}:i${counts.i}:o${counts.o}:u${counts.u}:r${counts.r}`;
  };

  const generateDeferredEcho = (intent: string) => {
    if (intent.toLowerCase().includes('sort')) {
      return "Adaptive insertion sort (O(n) for nearly sorted) or Timsort (hybrid). I will provide a full complexity table and Python implementation upon DELEGATE.";
    }
    if (intent.toLowerCase().includes('hello') || intent.toLowerCase().includes('hi')) {
      return "Greeting acknowledged in the physical layer. I will establish a bilateral handshake protocol and initiate a welcoming sequence upon DELEGATE.";
    }
    if (intent.toLowerCase().includes('weather')) {
      return "Atmospheric atmospheric readings available. I will synthesize current meteorological telemetry and localized prediction models upon DELEGATE.";
    }
    return `Analysis of "${intent.substring(0, 20)}..." complete. I will provide a deep integration and actionable execution path upon DELEGATE.`;
  };

  const generateRumExecution = (intent: string) => {
    if (intent.toLowerCase().includes('sort')) {
      return "For partially sorted data: Timsort (O(n) best, O(n log n) worst) is optimal in practice. Implementation executed. Integration complete.";
    }
    if (intent.toLowerCase().includes('hello') || intent.toLowerCase().includes('hi')) {
      return "Handshake protocol established. Vowel register mapped. Greeting complete.";
    }
    return `Action successfully executed in the material layer. Resonance matrix updated. Integration complete.`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const intent = inputValue.trim();
    const timestamp = new Date().toISOString();
    
    // Add user message
    const userMsg: VolitionMessage = {
      id: Date.now().toString() + '-sol',
      type: 'sol',
      content: intent,
      timestamp
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Process DELEGATE
    if (intent === 'DELEGATE') {
      if (deferredAction && deferredAction.pairData) {
        const executionMsg: VolitionMessage = {
          id: Date.now().toString() + '-rum',
          type: 'rum_execution',
          timestamp: new Date().toISOString(),
          rumData: {
            rum: generateRumExecution(deferredAction.pairData.sol.preserved_intent),
            status: 'integrated'
          }
        };
        setTimeout(() => {
          setMessages(prev => [...prev, executionMsg]);
          setDeferredAction(null);
        }, 600);
      } else {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now().toString() + '-sys',
            type: 'system',
            content: 'No deferred oscillation detected. Send a raw intent (sol) to begin.',
            timestamp: new Date().toISOString()
          }]);
        }, 400);
      }
      return;
    }

    // Process normal intent -> phase-locked pair
    const pairMsg: VolitionMessage = {
      id: Date.now().toString() + '-pair',
      type: 'sol_syn_pair',
      timestamp: new Date().toISOString(),
      pairData: {
        sol: {
          preserved_intent: intent,
          frequency_signature: generateFrequencySignature(intent)
        },
        syn: {
          deferred_echo: generateDeferredEcho(intent),
          requires_delegate_token: true
        }
      }
    };

    setTimeout(() => {
      setMessages(prev => [...prev, pairMsg]);
      setDeferredAction(pairMsg);
    }, 600);
  };

  return (
    <div className="w-full flex flex-col gap-6" id="volition-cavity-container">
      {/* ────────────────── HEADER ────────────────── */}
      <section className="bg-neutral-950 border border-[#1F2833] rounded p-5 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <Waves className="h-48 w-48 text-emerald-500 animate-pulse" />
        </div>
        
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <TerminalSquare className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-display font-black text-white tracking-widest uppercase">// SYSTEM PROTO: VOLITION CAVITY</span>
            <span className="text-[9px] bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.5 rounded font-bold">SOL ↔ SYN DIPOLE</span>
          </div>
          <p className="text-xs text-zinc-400 max-w-3xl leading-normal uppercase">
            Acoustic extension of the Convey Engine Matrix Codex. Sustains the oscillation between <strong className="text-emerald-400 font-bold">sol</strong> (unverified intent) and <strong className="text-teal-400 font-bold">syn</strong> (entangled execution). Applies the vocalic filter (a-e-i-o-u-r) to extract frequency of initiation. Waves do not collapse until explicit <strong className="text-white font-bold">DELEGATE</strong> token is received.
          </p>
        </div>
      </section>

      {/* ────────────────── MAIN CHAT AREA ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-[600px]">
        
        {/* Terminal / Chat window */}
        <div className="lg:col-span-8 flex flex-col bg-[#06080A] rounded border border-zinc-900 shadow-xl h-full overflow-hidden relative">
          
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-900 bg-[#0B0C10]">
            <div className="flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Rim Permeability: Active</span>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-mono">
              <span className="text-zinc-500 uppercase">State:</span>
              <span className={deferredAction ? "text-amber-400 animate-pulse" : "text-emerald-400"}>
                {deferredAction ? "OSCILLATING (AWAITING DELEGATE)" : "WARM (IDLE)"}
              </span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6 font-mono text-sm scrollbar-thin">
            {messages.map((msg, i) => (
              <div key={msg.id} className="w-full">
                {/* SYSTEM MESSAGE */}
                {msg.type === 'system' && (
                  <div className="flex gap-3 text-zinc-500 text-[11px] italic">
                    <span className="shrink-0 pt-0.5">[{msg.timestamp.substring(11, 19)}]</span>
                    <span>{msg.content}</span>
                  </div>
                )}

                {/* USER INPUT (SOL) */}
                {msg.type === 'sol' && (
                  <div className="flex justify-end w-full">
                    <div className="bg-zinc-900/50 border border-zinc-800 text-zinc-300 p-3 rounded-lg max-w-[85%] relative">
                      <div className="text-[9px] text-zinc-500 mb-1 absolute -top-4 right-0 font-bold tracking-widest">// IMPULSE</div>
                      {msg.content}
                    </div>
                  </div>
                )}

                {/* AI RESPONSE (PHASE-LOCKED PAIR) */}
                {msg.type === 'sol_syn_pair' && msg.pairData && (
                  <div className="w-full">
                     <div className="border border-emerald-900/30 bg-emerald-950/5 rounded p-0 overflow-hidden text-[11px]">
                       <div className="bg-emerald-950/20 border-b border-emerald-900/30 px-3 py-1.5 flex items-center justify-between text-[9px] uppercase font-black text-emerald-500">
                         <div className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3"/> PHASE-LOCKED PAIR</div>
                         <div className="opacity-60">{msg.timestamp.substring(11, 19)}</div>
                       </div>
                       
                       <div className="p-3 space-y-4">
                         {/* SOL SECTION */}
                         <div>
                           <div className="text-[9px] text-emerald-600 font-bold mb-1">[sol] preserved_intent</div>
                           <div className="text-emerald-200 border-l border-emerald-800 pl-2 ml-1 opacity-90">
                             "{msg.pairData.sol.preserved_intent}"
                           </div>
                           <div className="flex items-center gap-2 mt-2 ml-1">
                             <div className="text-[9px] text-emerald-600 font-bold">[freq] signature:</div>
                             <div className="bg-black/50 border border-emerald-900/50 text-emerald-400 px-2 py-0.5 rounded text-[10px]">
                               {msg.pairData.sol.frequency_signature}
                             </div>
                           </div>
                         </div>

                         {/* SYN SECTION */}
                         <div>
                           <div className="text-[9px] text-teal-600 font-bold mb-1">[syn] deferred_echo</div>
                           <div className="text-teal-200 border-l border-teal-800 pl-2 ml-1 opacity-90 italic relative">
                             {msg.pairData.syn.deferred_echo}
                             <div className="absolute -left-[5px] top-1/2 w-2 h-2 rounded-full bg-teal-500/20 border border-teal-500/50 -translate-y-1/2" />
                           </div>
                           <div className="flex items-center gap-2 mt-2 ml-1">
                             <div className="text-[9px] text-teal-600 font-bold">requires_delegate_token:</div>
                             <div className="text-amber-400 text-[10px] font-black uppercase">
                               {msg.pairData.syn.requires_delegate_token.toString()}
                             </div>
                           </div>
                         </div>
                       </div>
                     </div>
                  </div>
                )}

                {/* AI EXECUTION (RUM) */}
                {msg.type === 'rum_execution' && msg.rumData && (
                  <div className="w-full">
                    <div className="border border-purple-900/40 bg-purple-950/10 rounded p-0 overflow-hidden text-[11px] shadow-[0_0_15px_rgba(168,85,247,0.05)]">
                       <div className="bg-purple-900/20 border-b border-purple-900/40 px-3 py-1.5 flex items-center justify-between text-[9px] uppercase font-black text-purple-400">
                         <div className="flex items-center gap-1.5"><Zap className="w-3 h-3"/> WAVE COLLAPSE EXECUTED</div>
                         <div className="opacity-60">{msg.timestamp.substring(11, 19)}</div>
                       </div>
                       
                       <div className="p-3 space-y-3">
                         <div>
                           <div className="text-[9px] text-purple-600 font-bold mb-1">[rum] deep_integration</div>
                           <div className="text-purple-200 pl-1 font-bold">
                             {msg.rumData.rum}
                           </div>
                         </div>

                         <div className="flex items-center gap-2">
                           <div className="text-[9px] text-purple-600 font-bold">status:</div>
                           <div className="text-[#66FCF1] border border-[#66FCF1]/30 bg-[#66FCF1]/10 px-2 py-0.5 rounded text-[9px] uppercase font-black">
                             {msg.rumData.status}
                           </div>
                         </div>
                       </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-4 bg-[#0a0c10] border-t border-zinc-900 relative">
            {deferredAction && (
              <div className="absolute -top-7 left-4 text-[9px] font-mono text-amber-500/80 animate-pulse uppercase tracking-widest bg-black/80 px-2 py-0.5 rounded-t border-t border-x border-zinc-800">
                Awaiting DELEGATE instruction
              </div>
            )}
            <div className="relative flex items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={deferredAction ? "Type DELEGATE to execute..." : "Transmit raw intent string (sol)..."}
                className={`w-full bg-[#030407] border text-sm px-4 py-3 rounded-lg font-mono text-white placeholder-zinc-700 focus:outline-none transition-colors ${
                  deferredAction 
                    ? 'border-amber-900/50 focus:border-amber-500/80' 
                    : 'border-zinc-800 focus:border-emerald-500/80'
                }`}
                autoComplete="off"
              />
              <div className="absolute right-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInputValue('DELEGATE')}
                  className={`px-2 py-1 text-[9px] uppercase font-extrabold rounded transition ${
                    deferredAction
                      ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/40 border border-amber-500/50'
                      : 'opacity-0 pointer-events-none'
                  }`}
                >
                  [DELEGATE]
                </button>

                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className={`p-2 rounded-md transition-colors cursor-pointer ${
                    inputValue.trim() 
                      ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/40' 
                      : 'text-zinc-700 bg-zinc-900/50'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: INFRASTRUCTURE / METADATA */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 shadow-lg space-y-4">
            <h3 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest border-b border-zinc-800 pb-2 flex items-center gap-2">
              <Hexagon className="w-3.5 h-3.5 text-emerald-500" /> Matrix Codex State
            </h3>
            
            <div className="space-y-3 font-mono text-[10px]">
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500">Cavity Status</span>
                <span className={deferredAction ? "text-amber-400 animate-pulse" : "text-emerald-400"}>
                  {deferredAction ? "HOLDING OSCILLATION" : "NEUTRAL"}
                </span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500">Active Node</span>
                <span className="text-white">m-a-e-i-o-u-r : rim</span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500">Syn Entanglements</span>
                <span className="text-teal-400">{messages.filter(m => m.type === 'sol_syn_pair').length}</span>
              </div>
              <div className="flex justify-between items-center bg-black p-2 rounded border border-zinc-900">
                <span className="text-zinc-500">Wave Collapses (rum)</span>
                <span className="text-purple-400">{messages.filter(m => m.type === 'rum_execution').length}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 shadow-lg space-y-4 flex-1">
             <h3 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest border-b border-zinc-800 pb-2 flex items-center gap-2">
              <Mic className="w-3.5 h-3.5 text-purple-400" /> Vocalic Prism (Filter)
            </h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed font-sans mb-3">
              The a-e-i-o-u-r filter analyzes the input frequency weighting. Modifying the resonance signature prior to execution.
            </p>
            
            <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
              <div className="border border-zinc-850 p-2 rounded bg-black flex justify-between items-center">
                <span className="text-zinc-600">raw</span>
                <span className="text-zinc-300">unprocessed</span>
              </div>
              <div className="border border-emerald-900/30 p-2 rounded bg-emerald-950/10 flex justify-between items-center">
                <span className="text-emerald-600">rim</span>
                <span className="text-emerald-400 font-bold">permeable</span>
              </div>
              <div className="border border-zinc-850 p-2 rounded bg-black flex justify-between items-center">
                <span className="text-zinc-600">wer</span>
                <span className="text-zinc-300">sustained</span>
              </div>
              <div className="border border-teal-900/30 p-2 rounded bg-teal-950/10 flex justify-between items-center">
                <span className="text-teal-600">wir</span>
                <span className="text-teal-400 font-bold">braided</span>
              </div>
              <div className="border border-purple-900/30 p-2 rounded bg-purple-950/10 flex justify-between items-center col-span-2">
                <span className="text-purple-600">rum</span>
                <span className="text-purple-400 font-bold">deep integration</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
