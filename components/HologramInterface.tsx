
import React, { useState } from 'react';
import { generateVelvetImage, generateVelvetVideo } from '../services/geminiService';
import { GenerationType, GenerationResult, GenerationStatus } from '../types';
import ReadmeModal from './ReadmeModal';

const HologramInterface: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [history, setHistory] = useState<GenerationResult[]>([]);
  const [isReadmeOpen, setIsReadmeOpen] = useState(false);
  const [status, setStatus] = useState<GenerationStatus>({
    loading: false,
    error: null,
    progress: ''
  });
  const [activeResult, setActiveResult] = useState<GenerationResult | null>(null);

  const handleGenerate = async (type: GenerationType) => {
    setStatus({ loading: true, error: null, progress: `INITIATING STYLIZER_${type}...` });
    
    try {
      let url = '';
      if (type === 'IMAGE') {
        url = await generateVelvetImage(prompt);
      } else {
        // Find the last image in history or use activeResult if it's an image
        const sourceImage = activeResult?.type === 'IMAGE' ? activeResult.url : history.find(h => h.type === 'IMAGE')?.url;
        url = await generateVelvetVideo(prompt, (msg) => {
          setStatus(prev => ({ ...prev, progress: msg }));
        }, sourceImage);
      }

      const newResult: GenerationResult = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        url,
        timestamp: Date.now(),
        prompt: prompt || 'Standard Synthesis'
      };

      setHistory(prev => [newResult, ...prev]);
      setActiveResult(newResult);
      setStatus({ loading: false, error: null, progress: '' });
      setPrompt('');
    } catch (err: any) {
      console.error(err);
      setStatus({ 
        loading: false, 
        error: err.message || 'Fatal stylizer error. Signal lost.', 
        progress: '' 
      });
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glitch-border bg-black/80 p-6 rounded-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="orbitron text-sm font-bold uppercase text-[#00ff41]">Stylizer Vectors</h2>
              <button 
                onClick={() => setIsReadmeOpen(true)}
                className="text-[10px] text-[#00ff41] opacity-60 hover:opacity-100 underline decoration-dotted transition-opacity"
              >
                [MANIFESTO]
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase opacity-50 block mb-1">Decay Parameters (Prompt)</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. advanced digital decay, rotting holographic skin, flickering neon moss..."
                  className="w-full bg-black border border-[#00ff41]/50 p-3 text-sm focus:outline-none focus:border-[#00ff41] text-[#00ff41] h-24 resize-none"
                />
                <div className="mt-3 p-2 bg-[#00ff41]/5 border border-[#00ff41]/20 rounded-sm">
                  <p className="text-[9px] opacity-80 uppercase leading-relaxed font-bold">Stylizer Tip:</p>
                  <p className="text-[9px] opacity-60 uppercase leading-relaxed italic mt-1">
                    1. Run <span className="text-[#00ff41]">RECON_STILL</span> to generate the base entity.<br/>
                    2. Run <span className="text-[#00ff41]">RECON_MOTION</span> to animate that specific result with decaying movement.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  disabled={status.loading}
                  onClick={() => handleGenerate('IMAGE')}
                  className="glitch-border bg-[#00ff41]/10 hover:bg-[#00ff41]/20 py-3 text-xs uppercase font-bold tracking-widest transition-all disabled:opacity-50"
                >
                  RECON_STILL
                </button>
                <button
                  disabled={status.loading}
                  onClick={() => handleGenerate('VIDEO')}
                  className="glitch-border bg-[#00ff41]/10 hover:bg-[#00ff41]/20 py-3 text-xs uppercase font-bold tracking-widest transition-all disabled:opacity-50"
                >
                  RECON_MOTION
                </button>
              </div>
            </div>
          </div>

          {/* Status Window */}
          <div className="glitch-border bg-black/80 p-4 min-h-[120px] rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 text-[8px] opacity-30">STYLIZER_LOG</div>
            {status.loading ? (
              <div className="space-y-2">
                <div className="text-xs animate-pulse font-bold">&gt; {status.progress}</div>
                <div className="h-1 bg-gray-900 w-full overflow-hidden relative">
                  <div className="h-full bg-[#00ff41] animate-[progress_2s_linear_infinite] absolute inset-0 w-1/3"></div>
                </div>
              </div>
            ) : status.error ? (
              <div className="text-xs text-red-500 font-bold uppercase overflow-y-auto max-h-[80px] custom-scrollbar">
                &gt; SYNTH_ERROR:
                <p className="mt-1 font-normal lowercase leading-relaxed border-t border-red-500/30 pt-1">{status.error}</p>
              </div>
            ) : (
              <div className="text-xs opacity-60">
                {activeResult ? (
                  <>
                    <p className="text-[#00ff41]">&gt; SYNTHESIS_SUCCESS</p>
                    <p>&gt; SESSION_ID: {activeResult.id}</p>
                    <p>&gt; OUTPUT_TYPE: {activeResult.type}</p>
                    <p className="truncate">&gt; ACTIVE_VECTORS: {activeResult.prompt}</p>
                  </>
                ) : (
                  <p>&gt; AWAITING OPERATOR INPUT...</p>
                )}
              </div>
            )}
          </div>

          {/* History / Archive */}
          <div className="hidden lg:block space-y-2">
             <h3 className="text-[10px] uppercase opacity-50 mb-2">Synthesis Archive</h3>
             <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
               {history.map(item => (
                 <div 
                   key={item.id} 
                   onClick={() => setActiveResult(item)}
                   className={`p-2 border cursor-pointer transition-all ${activeResult?.id === item.id ? 'border-[#00ff41] bg-[#00ff41]/10' : 'border-[#00ff41]/20 hover:border-[#00ff41]/50'}`}
                 >
                   <div className="flex justify-between items-center text-[10px]">
                     <span className="truncate max-w-[150px]">{item.prompt}</span>
                     <span className="opacity-50">{item.type}</span>
                   </div>
                 </div>
               ))}
               {history.length === 0 && <p className="text-[10px] opacity-30 italic text-center py-4">ARCHIVE_EMPTY</p>}
             </div>
          </div>
        </div>

        {/* Main Display Area */}
        <div className="lg:col-span-8 flex flex-col">
          <div className={`glitch-border bg-black/90 relative flex items-center justify-center overflow-hidden rounded-sm group transition-all duration-500 ${activeResult?.type === 'VIDEO' ? 'aspect-video' : 'aspect-square'}`}>
            {activeResult ? (
              <div className="w-full h-full p-2">
                <div className="w-full h-full relative border border-[#00ff41]/20 overflow-hidden bg-black">
                   {/* Decorative HUD Elements */}
                   <div className="absolute top-4 left-4 z-10 text-[10px] pointer-events-none opacity-80 space-y-1 drop-shadow-sm">
                      <p className="font-bold flex items-center text-[#00ff41]">
                        <span className="w-2 h-2 bg-[#00ff41] rounded-full inline-block mr-2 animate-pulse"></span>
                        SYNTH_FEED_{activeResult.id}
                      </p>
                      <p>DECAY_STATE: HIGH</p>
                      <p>INTEGRITY: UNSTABLE</p>
                   </div>
                   <div className="absolute bottom-4 right-4 z-10 text-[10px] pointer-events-none opacity-80 text-right drop-shadow-sm">
                      <p>ENTITY: NEON_OPERATOR</p>
                      <p>STYLIZER_ID: mps_v1_{activeResult.id}</p>
                      <p className="text-[#00ff41]/50 uppercase">{activeResult.type === 'VIDEO' ? 'motion_loop' : 'still_frame'}</p>
                   </div>
                   
                   {/* Visual content */}
                   <div className="w-full h-full relative flex items-center justify-center">
                      <div className="absolute inset-0 bg-[#00ff41]/5 pointer-events-none mix-blend-overlay z-10"></div>
                      {activeResult.type === 'IMAGE' ? (
                        <img 
                          src={activeResult.url} 
                          className="w-full h-full object-contain hologram-glow"
                          alt="Digital Still"
                        />
                      ) : (
                        <video 
                          src={activeResult.url} 
                          className="w-full h-full object-contain hologram-glow"
                          autoPlay 
                          loop 
                          muted 
                          playsInline
                        />
                      )}
                      {/* Noise & Scanlines Overlay */}
                      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-20"></div>
                      <div className="absolute inset-0 pointer-events-none z-20" style={{
                        background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.05), rgba(0,0,0,0.05) 1px, transparent 1px, transparent 2px)',
                        backgroundSize: '100% 2px'
                      }}></div>
                   </div>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4 p-10">
                 <div className="w-24 h-24 border-2 border-[#00ff41]/20 rounded-full mx-auto flex items-center justify-center animate-spin-slow">
                   <div className="w-16 h-16 border-2 border-[#00ff41]/40 rounded-full flex items-center justify-center animate-spin-reverse">
                      <div className="w-4 h-4 bg-[#00ff41]/60 rounded-full animate-pulse"></div>
                   </div>
                 </div>
                 <p className="orbitron text-xs opacity-50 tracking-widest uppercase">
                   {status.loading ? 'Synchronizing Custom Safety Layer...' : 'Awaiting Stylizer Vectors'}
                 </p>
              </div>
            )}
          </div>
          
          {/* Detail Info Bar */}
          <div className="mt-4 flex flex-wrap gap-4 text-[10px] uppercase opacity-60">
             <div className="bg-[#00ff41]/5 border border-[#00ff41]/20 px-3 py-1">ARCHIVE: MARSHALL_CORE</div>
             <div className="bg-[#00ff41]/5 border border-[#00ff41]/20 px-3 py-1">SUBJECT: THE_NEON_OPERATOR</div>
             <div className="bg-[#00ff41]/5 border border-[#00ff41]/20 px-3 py-1">STATE: {status.loading ? 'PROCESSING' : 'IDLE'}</div>
          </div>
        </div>
      </div>

      <ReadmeModal 
        isOpen={isReadmeOpen} 
        onClose={() => setIsReadmeOpen(false)} 
      />

      <style>{`
        @keyframes progress {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 4s linear infinite; }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #000;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #00ff4133;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #00ff4166;
        }
      `}</style>
    </>
  );
};

export default HologramInterface;
