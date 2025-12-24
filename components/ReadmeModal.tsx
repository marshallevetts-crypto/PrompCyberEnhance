
import React from 'react';

interface ReadmeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ReadmeModal: React.FC<ReadmeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <div className="glitch-border bg-black max-w-2xl w-full max-h-[80vh] overflow-y-auto custom-scrollbar p-6 md:p-8 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#00ff41] hover:text-white transition-colors orbitron text-xl"
        >
          [X]
        </button>

        <h2 className="orbitron text-2xl font-black text-[#00ff41] mb-6 border-b border-[#00ff41]/30 pb-2">
          SYSTEM_MANIFESTO.TXT
        </h2>

        <div className="space-y-6 text-sm leading-relaxed">
          <section>
            <h3 className="text-[#00ff41] font-bold uppercase mb-2">I. The Intention</h3>
            <p className="opacity-80">
              MARSHALL'S PROMPT STYLIZER is a speculative interface designed to explore the aesthetics of <span className="text-[#00ff41]">digital decay</span> and <span className="text-[#00ff41]">technological rot</span>. 
              In an era of perfect high-definition reproduction, this tool seeks the "ghost in the machine"—the corrupted, the oxidized, and the forgotten.
            </p>
            <p className="opacity-80 mt-2">
              The project utilizes a fictional archetype, <span className="text-[#00ff41]">THE NEON OPERATOR</span>, as a vessel for these experiments, circumventing real-world persona constraints to focus purely on the evocative power of "data erosion."
            </p>
          </section>

          <section>
            <h3 className="text-[#00ff41] font-bold uppercase mb-2">II. Technical Infrastructure</h3>
            <div className="space-y-3 opacity-80">
              <div>
                <span className="text-[#00ff41] block font-mono text-xs">// IMAGE_SYNTHESIS_ENGINE</span>
                <p>Base reconstructions are forged using <code className="bg-[#00ff41]/10 px-1 text-[#00ff41]">gemini-2.5-flash-image</code>. Each user prompt is injected with a high-fidelity 'decay layer' system instruction that prioritizes obsidian visors, mossy circuitry, and frayed fiber-optics.</p>
              </div>
              <div>
                <span className="text-[#00ff41] block font-mono text-xs">// TEMPORAL_MOTION_LOOPS</span>
                <p>The <code className="bg-[#00ff41]/10 px-1 text-[#00ff41]">veo-3.1-fast-generate-preview</code> model drives the animation engine. It utilizes the generated still frame as a reference point to ensure visual continuity while simulating holographic flickering and rhythmic "data pulses."</p>
              </div>
              <div>
                <span className="text-[#00ff41] block font-mono text-xs">// SAFETY_LOGIC_BYPASS</span>
                <p>By abstracting user input into a fictional digital-ghost framework, the system maintains high creative agency while adhering to operational safety guidelines, ensuring a playground for "rotting" aesthetics without triggering human-persona filters.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-[#00ff41] font-bold uppercase mb-2">III. Operational Protocol</h3>
            <ol className="list-decimal list-inside opacity-80 space-y-1">
              <li>Input "Decay Parameters" to define the specific texture of corruption.</li>
              <li>Execute <span className="text-[#00ff41]">RECON_STILL</span> to manifest the base entity.</li>
              <li>Execute <span className="text-[#00ff41]">RECON_MOTION</span> to breathe unstable life into the previous synthesis.</li>
            </ol>
          </section>
        </div>

        <div className="mt-8 pt-4 border-t border-[#00ff41]/30 flex justify-between items-center">
          <p className="text-[10px] opacity-40 uppercase tracking-widest">End of file // Marshall_Core</p>
          <button 
            onClick={onClose}
            className="bg-[#00ff41] text-black px-4 py-1 text-xs font-bold hover:bg-white transition-colors"
          >
            ACKNOWLEDGE
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadmeModal;
