import React, { useState } from 'react';
import jsPDF from 'jspdf';
import { 
  FileText, 
  Printer, 
  BookOpen, 
  Activity, 
  Cpu, 
  Orbit, 
  Globe2,
  Network,
  Zap,
  ShieldCheck,
  Scale
} from 'lucide-react';

export default function SovereignTechnicalAnalysisPanel() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Create PDF natively to bypass html2canvas CSS parsing issues with Tailwind v4 'oklch' colors
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4'
      });

      let yPos = 50;
      const margin = 50;
      const pageWidth = doc.internal.pageSize.width;
      const textWidth = pageWidth - margin * 2;

      // Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('MAEIOUR: Technical Analysis & Framework Report', margin, yPos);
      yPos += 40;

      // Section 1
      doc.setFontSize(14);
      doc.text('I. Conceptualization of MAEIOUR', margin, yPos);
      yPos += 20;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      const lines1 = doc.splitTextToSize("MAEIOUR (Moral Entropy, Allocation Elasticity, Economic Equity, Inclusion, Output Clarity, Utilitarian Value, Resonance Velocity) is a Structuraligility Framework. It functions as a Cosmic Client Stewardship Layer, operating under the premise that the universe itself provides a carrying capacity and establishes biophysical and ethical boundaries.\n\nIn legacy economic models, opaque algorithms manipulate attention and extract value by capitalizing on societal friction and outrage. MAEIOUR inverses this completely. It quantifies friction as an economic deficit (Cosmic Debt) and converts its neutralization into liquid utility (Civility Yield).\n\nThe architecture is fundamentally anti-authoritarian. It does not dictate human action. Rather, it monitors thermodynamic and social entropy in digital networks. When structural friction exceeds safe boundaries, MAEIOUR explicitly pauses automated routines and routes decision-making back to humanity via Liquid Democratic mechanisms. It is the invisible skeleton of a people-owned economy.", textWidth);
      doc.text(lines1, margin, yPos);
      yPos += lines1.length * 15 + 30;

      // Section 2
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text("II. The 5 W's & How", margin, yPos);
      yPos += 25;

      const ws = [
        { title: "WHO", content: "The Operators: Every human participant. The system mandates that control remains decentralized.\nThe Client: The Cosmic Client (the universe/biosphere), which 'accuses' the system when its thermodynamic carrying capacity is violated by high operational or moral friction.\nThe Arbitrator: The MAEIOUR Engine acts merely as a transparent, immutable referee and metric synthesizer." },
        { title: "WHAT", content: "A Classical-Quantum Hybrid Ecosystem. It integrates:\n1. A Cosmic Conversion Engine that interprets data into a Content Richness Index (R_ct).\n2. A Hybrid Equity Ledger that translates reduced system friction directly into liquid operational capital, funding its own infrastructure." },
        { title: "WHERE", content: "Deployed across Distributed Edge Infrastructure. It lives conceptually layered over existing web topologies—ingesting social/telemetry streams, processing them in stateless containers (like Google Cloud Run), and committing receipts to a public, immutable global ledger." },
        { title: "WHEN", content: "In Real-Time. Stewardship cycles operate continuously (Cycle Tock). When topological charge indicates smooth states, it optimizes quietly. When systemic debt breaches threshold (e.g., > 0.55), the system immediately halts automation, activating synchronous democratic verification gates." },
        { title: "WHY", content: "Current systems incentivize toxicity, algorithmic outrage, and zero-sum extraction. We need an engine that makes civic health financially viable. MAEIOUR exists to align the economic success of global communications directly with low friction, high equity, and reduced systemic drag. It provides the Structuraligility needed to merge global economics with cosmic-scale ethics without sacrificing performance." }
      ];

      ws.forEach(item => {
        // Pagination check
        if (yPos > doc.internal.pageSize.height - 80) {
          doc.addPage();
          yPos = 50;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(item.title, margin, yPos);
        yPos += 15;
        
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const contentLines = doc.splitTextToSize(item.content, textWidth);
        doc.text(contentLines, margin, yPos);
        yPos += contentLines.length * 14 + 15;
      });

      yPos += 15;

      // Pagination check
      if (yPos > doc.internal.pageSize.height - 100) {
        doc.addPage();
        yPos = 50;
      }

      // Section 3
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text("III. HOW: The Operations Pipeline", margin, yPos);
      yPos += 25;

      const pipeline = [
        { title: "1. Telemetry & Triple Modular Redundancy (TMR)", desc: "The engine ingests raw traffic data. TMR ensures consensus across multi-channel ingestion logic, neutralizing spoofed data and verifying base Friction (F_c) signatures natively." },
        { title: "2. Gauge Holonomy & Topological Charge (Q_top)", desc: "Raw integers are mapped into Non-Abelian connection matrices (SU(3) topology). The engine computes field curvature. If friction generates a structural knot, the resulting Topological Charge identifies hidden systemic stress." },
        { title: "3. Soliton Grover Amplification (Stage 1.5)", desc: "When Q_top indicates anomalous states, the system simulates a quantum Grover Search block. A Phase Oracle inverts the target amplitude, and the Diffuser amplifies the signal. Rare, hidden toxic coordination is boosted out of the noise floor to be addressed." },
        { title: "4. Quantum-Inspired MAEIOUR Yield Simulator", desc: "Using a 128-dimensional complex state vector, the engine calculates the Content Richness Expectation Value (R_ct) via Hermitian observables. Output clarity and utilitarian value raise the score; moral entropy penalizes it." },
        { title: "5. Cosmic Client Gating & Democratic Collapse", desc: "If trailing Friction Debt passes 0.55, the universe 'accuses'. The system enters a hard pause. Policy Superpositions are proposed and the state is only collapsed (executed) via human Liquid Democratic consensus." },
        { title: "6. Hybrid Equity Reconciliation Ledger", desc: "Once optimized, the differential (neutralized friction) is quantized. Reclaimed compute entropy mints 'Civility Yield'. 40% funds the Global Commons, 30% pays off systemic debt, and 30% forms the self-hosting reserve." }
      ];

      pipeline.forEach(item => {
        // Pagination check
        if (yPos > doc.internal.pageSize.height - 60) {
          doc.addPage();
          yPos = 50;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        const titleLines = doc.splitTextToSize(item.title, textWidth);
        doc.text(titleLines, margin, yPos);
        yPos += titleLines.length * 15;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const descLines = doc.splitTextToSize(item.desc, textWidth);
        doc.text(descLines, margin, yPos);
        yPos += descLines.length * 14 + 15;
      });

      doc.save('MAEIOUR_Technical_Analysis_and_Concept.pdf');
    } catch (error) {
      console.error('Error generating PDF', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 font-mono text-zinc-300 max-w-5xl mx-auto border border-zinc-900 rounded-xl">
      
      {/* HEADER SECTION */}
      <section className="bg-[#050A0F] border-b border-zinc-900 rounded-t-xl p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        
        <div className="space-y-2 max-w-3xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-500" /> 
            MAEIOUR: Comprehensive Technical Analysis
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
             Architectural review, operational methodology, and conceptual framework of the completely integrated MAEIOUR ecosystem.
          </p>
        </div>

        <button 
          onClick={handleExportPDF}
          disabled={isExporting}
          data-html2canvas-ignore="true"
          className={`px-6 py-3 rounded text-xs font-black tracking-widest uppercase transition-all duration-300 border flex items-center gap-2 z-10 ${
            isExporting 
              ? 'bg-zinc-900 border-zinc-800 text-zinc-600 cursor-not-allowed'
              : 'bg-indigo-950/40 text-indigo-400 border-indigo-500/40 hover:bg-indigo-900/40'
          }`}
        >
          <Printer className={`h-4 w-4 ${isExporting ? 'animate-pulse' : ''}`} /> 
          {isExporting ? 'Generating PDF...' : 'Export Report (PDF)'}
        </button>
      </section>

      <div className="space-y-12 p-6 md:p-8 pt-0">
        
        {/* CONCEPTUALIZATION */}
        <section className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-6 md:p-8 shadow-xl print:bg-transparent print:border-none print:shadow-none print:p-0">
          <div className="flex items-center gap-3 mb-6 print:mb-4">
            <Globe2 className="h-6 w-6 text-indigo-500 print:text-black" />
            <h3 className="text-lg font-black uppercase tracking-widest text-white print:text-black border-b border-zinc-800 print:border-black/20 pb-2 w-full">I. Conceptualization of MAEIOUR</h3>
          </div>
          
          <div className="space-y-4 text-sm leading-relaxed text-zinc-400 print:text-gray-800">
            <p>
              <strong className="text-zinc-200 print:text-black tracking-wider">MAEIOUR</strong> (Moral Entropy, Allocation Elasticity, Economic Equity, Inclusion, Output Clarity, Utilitarian Value, Resonance Velocity) is not a conventional application; it is a <strong className="text-zinc-200 print:text-black">Structuraligility Framework</strong>. It functions as a "Cosmic Client Stewardship Layer," operating under the premise that the universe itself provides a carrying capacity and establishes biophysical and ethical boundaries.
            </p>
            <p>
              In legacy economic models, opaque algorithms manipulate attention and extract value by capitalizing on societal friction and outrage. MAEIOUR inverses this completely. It quantifies friction as an economic deficit ("Cosmic Debt") and converts its neutralization into liquid utility ("Civility Yield").
            </p>
            <p>
              The architecture is fundamentally anti-authoritarian. It does not dictate human action. Rather, it monitors thermodynamic and social entropy in digital networks. When structural friction exceeds safe boundaries, MAEIOUR explicitly pauses automated routines and routes decision-making back to humanity via Liquid Democratic mechanisms. It is the invisible skeleton of a people-owned economy.
            </p>
          </div>
        </section>

        {/* THE 5 W's & HOW */}
        <section className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-6 md:p-8 shadow-xl print:bg-transparent print:border-none print:shadow-none print:p-0">
          <div className="flex items-center gap-3 mb-6 print:mb-4">
            <BookOpen className="h-6 w-6 text-cyan-500 print:text-black" />
            <h3 className="text-lg font-black uppercase tracking-widest text-white print:text-black border-b border-zinc-800 print:border-black/20 pb-2 w-full">II. The 5 W's & How</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 print:block print:space-y-6">
            
            {/* WHO */}
            <div className="print:mb-6">
              <h4 className="text-cyan-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2 print:text-black">
                <span className="bg-cyan-950 print:bg-gray-200 px-2 py-1 rounded">WHO</span>
              </h4>
              <p className="text-sm text-zinc-400 print:text-gray-800 leading-relaxed">
                <strong className="text-zinc-200 print:text-black">The Operators:</strong> Every human participant. The system mandates that control remains decentralized.<br/>
                <strong className="text-zinc-200 print:text-black">The Client:</strong> The "Cosmic Client" (the universe/biosphere), which "accuses" the system when its thermodynamic carrying capacity is violated by high operational or moral friction.<br/>
                <strong className="text-zinc-200 print:text-black">The Arbitrator:</strong> The MAEIOUR Engine acts merely as a transparent, immutable referee and metric synthesizer.
              </p>
            </div>

            {/* WHAT */}
            <div className="print:mb-6">
              <h4 className="text-fuchsia-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2 print:text-black">
                <span className="bg-fuchsia-950 print:bg-gray-200 px-2 py-1 rounded">WHAT</span>
              </h4>
              <p className="text-sm text-zinc-400 print:text-gray-800 leading-relaxed">
                A <strong className="text-zinc-200 print:text-black">Classical-Quantum Hybrid Ecosystem</strong>. It integrates:<br/>
                1. A <strong className="text-zinc-200 print:text-black">Cosmic Conversion Engine</strong> that interprets data into a Content Richness Index (R_ct).<br/>
                2. A <strong className="text-zinc-200 print:text-black">Hybrid Equity Ledger</strong> that translates reduced system friction directly into liquid operational capital, funding its own infrastructure.
              </p>
            </div>

            {/* WHERE */}
            <div className="print:mb-6">
              <h4 className="text-emerald-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2 print:text-black">
                <span className="bg-emerald-950 print:bg-gray-200 px-2 py-1 rounded">WHERE</span>
              </h4>
              <p className="text-sm text-zinc-400 print:text-gray-800 leading-relaxed">
                Deployed across <strong className="text-zinc-200 print:text-black">Distributed Edge Infrastructure</strong>. It lives conceptually layered over existing web topologies—ingesting social/telemetry streams, processing them in stateless containers (like Google Cloud Run), and committing receipts to a public, immutable global ledger.
              </p>
            </div>

            {/* WHEN */}
            <div className="print:mb-6">
              <h4 className="text-amber-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2 print:text-black">
                <span className="bg-amber-950 print:bg-gray-200 px-2 py-1 rounded">WHEN</span>
              </h4>
              <p className="text-sm text-zinc-400 print:text-gray-800 leading-relaxed">
                <strong className="text-zinc-200 print:text-black">In Real-Time.</strong> Stewardship cycles operate continuously (Cycle Tock). 
                When topological charge indicates smooth states, it optimizes quietly. 
                When systemic debt breaches threshold (e.g., &gt; 0.55), the system immediately halts automation, activating synchronous democratic verification gates.
              </p>
            </div>

            {/* WHY */}
            <div className="md:col-span-2 print:mb-6">
              <h4 className="text-rose-400 font-black uppercase tracking-widest mb-2 flex items-center gap-2 print:text-black">
                <span className="bg-rose-950 print:bg-gray-200 px-2 py-1 rounded">WHY</span>
              </h4>
              <p className="text-sm text-zinc-400 print:text-gray-800 leading-relaxed">
                Current systems incentivize toxicity, algorithmic outrage, and zero-sum extraction. We need an engine that makes civic health financially viable. MAEIOUR exists to align the economic success of global communications directly with low friction, high equity, and reduced systemic "drag." It provides the <strong className="text-zinc-200 print:text-black">Structuraligility</strong> needed to merge global economics with cosmic-scale ethics without sacrificing performance.
              </p>
            </div>

          </div>
        </section>

        {/* HOW: TECHNICAL PIPELINE */}
        <section className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-6 md:p-8 shadow-xl print:bg-transparent print:border-none print:shadow-none print:p-0">
          <div className="flex items-center gap-3 mb-6 print:mb-4">
            <Cpu className="h-6 w-6 text-purple-500 print:text-black" />
            <h3 className="text-lg font-black uppercase tracking-widest text-white print:text-black border-b border-zinc-800 print:border-black/20 pb-2 w-full">III. HOW: The Operations Pipeline</h3>
          </div>

          <div className="space-y-6 relative">
            <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-zinc-800 print:bg-gray-300"></div>

            <PipelineStep 
              num="1" 
              title="Telemetry & Triple Modular Redundancy (TMR)" 
              icon={ShieldCheck}
              desc="The engine ingests raw traffic data. TMR ensures consensus across multi-channel ingestion logic, neutralizing spoofed data and verifying base Friction (F_c) signatures natively."
            />

            <PipelineStep 
              num="2" 
              title="Gauge Holonomy & Topological Charge (Q_top)" 
              icon={Orbit}
              desc="Raw integers are mapped into Non-Abelian connection matrices (SU(3) topology). The engine computes field curvature. If friction generates a structural knot, the resulting Topological Charge identifies hidden systemic stress."
            />

            <PipelineStep 
              num="3" 
              title="Soliton Grover Amplification (Stage 1.5)" 
              icon={Zap}
              desc="When Q_top indicates anomalous states, the system simulates a quantum Grover Search block. A Phase Oracle inverts the target amplitude, and the Diffuser amplifies the signal. Rare, hidden toxic coordination is boosted out of the noise floor to be addressed."
            />

            <PipelineStep 
              num="4" 
              title="Quantum-Inspired MAEIOUR Yield Simulator" 
              icon={Activity}
              desc="Using a 128-dimensional complex state vector, the engine calculates the Content Richness Expectation Value (R_ct) via Hermitian observables. Output clarity and utilitarian value raise the score; moral entropy penalizes it."
            />

            <PipelineStep 
              num="5" 
              title="Cosmic Client Gating & Democratic Collapse" 
              icon={Scale}
              desc="If trailing Friction Debt passes 0.55, the universe 'accuses'. The system enters a hard pause. Policy Superpositions are proposed and the state is only collapsed (executed) via human Liquid Democratic consensus. MAEIOUR cannot override a human veto."
            />

            <PipelineStep 
              num="6" 
              title="Hybrid Equity Reconciliation Ledger" 
              icon={Network}
              desc="Once optimized, the differential (neutralized friction) is quantized. Reclaimed compute entropy mints 'Civility Yield'. 40% funds the Global Commons, 30% pays off systemic debt, and 30% forms the self-hosting reserve. The platform literally funds itself by cleaning the network."
            />

          </div>
        </section>

      </div>
      
      {/* PRINT STYLES OVERRIDE INJECTION */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { background-color: white !important; }
          #root, .app-container { background: white !important; color: black !important; }
          /* Hide app navigation chrome during print */
          header, nav, .sidebar { display: none !important; }
        }
      `}} />
    </div>
  );
}

function PipelineStep({ num, title, icon: Icon, desc }: { num: string, title: string, icon: any, desc: string }) {
  return (
    <div className="relative flex items-start gap-5 pl-2">
      <div className="relative z-10 bg-zinc-950 border border-zinc-700 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white shadow-lg print:bg-black print:text-white print:border-black">
        {num}
      </div>
      <div className="bg-black/50 border border-zinc-800 rounded p-4 flex-1 print:bg-transparent print:border-none print:p-0">
        <h4 className="text-zinc-200 font-bold uppercase tracking-widest text-sm flex items-center gap-2 mb-2 print:text-black">
          <Icon className="h-4 w-4 print:hidden text-zinc-500" />
          {title}
        </h4>
        <p className="text-xs leading-relaxed text-zinc-400 print:text-gray-700">
          {desc}
        </p>
      </div>
    </div>
  );
}
