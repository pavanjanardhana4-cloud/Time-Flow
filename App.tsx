
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { CameraCapture } from './components/CameraCapture';
import { EraSelector } from './components/EraSelector';
import { AppState, HistoricalEra } from './types';
import { GeminiService } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [selectedEra, setSelectedEra] = useState<HistoricalEra | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const gemini = GeminiService.getInstance();

  const handleCapture = (base64: string) => {
    setUserImage(base64);
    setAppState(AppState.SELECTING_ERA);
  };

  const handleEraSelect = async (era: HistoricalEra) => {
    if (!userImage) return;
    setSelectedEra(era);
    setAppState(AppState.PROCESSING);
    setIsProcessing(true);

    try {
      const generated = await gemini.generateHistoricalImage(userImage, era.promptSuffix);
      setResultImage(generated);
      setAppState(AppState.RESULT);
    } catch (err) {
      console.error(err);
      alert("We regret to inform you that the processing encountered an issue. Please try again.");
      setAppState(AppState.SELECTING_ERA);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAnalyze = async () => {
    if (!resultImage) return;
    setIsAnalyzing(true);
    setAnalysis(null);
    try {
      const text = await gemini.analyzeImage(resultImage);
      setAnalysis(text);
    } catch (err) {
      console.error(err);
      setAnalysis("Error: We apologize, but we could not retrieve the analysis at this moment.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleEdit = async () => {
    if (!resultImage || !editPrompt) return;
    setIsEditing(true);
    try {
      const edited = await gemini.editImage(resultImage, editPrompt);
      setResultImage(edited);
      setEditPrompt('');
    } catch (err) {
      console.error(err);
      alert("We regret to inform you that the edit operation was unsuccessful. Kindly try again.");
    } finally {
      setIsEditing(false);
    }
  };

  const reset = () => {
    setUserImage(null);
    setSelectedEra(null);
    setResultImage(null);
    setAnalysis(null);
    setAppState(AppState.IDLE);
  };

  return (
    <Layout>
      {appState === AppState.IDLE && (
        <div className="flex flex-col items-center justify-center text-center py-20 space-y-12 animate-fade-in">
          <div className="space-y-6">
            <h2 className="text-6xl md:text-8xl font-serif italic text-[#D4AF37]">Step Beyond Time</h2>
            <p className="text-xl text-neutral-400 font-light tracking-widest uppercase">Premium Historical Portraiture Excellence</p>
          </div>
          <button 
            onClick={() => setAppState(AppState.CAPTURING)}
            className="px-12 py-5 border border-[#D4AF37] text-[#D4AF37] text-lg uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-500 font-semibold shadow-2xl"
          >
            Enter the Atelier
          </button>
        </div>
      )}

      {appState === AppState.CAPTURING && (
        <CameraCapture onCapture={handleCapture} />
      )}

      {appState === AppState.SELECTING_ERA && (
        <EraSelector onSelect={handleEraSelect} />
      )}

      {appState === AppState.PROCESSING && (
        <div className="flex flex-col items-center justify-center py-24 space-y-8">
          <div className="relative">
            <div className="w-32 h-32 border-4 border-t-[#D4AF37] border-neutral-800 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-serif italic text-neutral-500">Chronos</div>
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-serif text-[#D4AF37]">Creating Your Masterpiece</h3>
            <p className="text-neutral-500 italic">Carefully crafting {selectedEra?.name} atmosphere...</p>
          </div>
        </div>
      )}

      {appState === AppState.RESULT && resultImage && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-fade-in">
          <div className="space-y-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-[#D4AF37] opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-black p-1">
                <img src={resultImage} alt="Temporal Projection" className="w-full shadow-2xl" />
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={reset}
                className="flex-1 py-4 bg-neutral-800 text-white uppercase tracking-widest text-sm font-semibold hover:bg-neutral-700 transition-colors"
              >
                New Journey
              </button>
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="flex-1 py-4 bg-[#D4AF37] text-black uppercase tracking-widest text-sm font-semibold hover:bg-[#c4a030] transition-colors disabled:opacity-50"
              >
                {isAnalyzing ? 'Consulting Curator...' : 'Analyze Artifact'}
              </button>
            </div>

            {/* Editing Section */}
            <div className="p-8 border border-neutral-800 bg-neutral-900/30 backdrop-blur">
              <h4 className="text-xl font-serif text-[#D4AF37] mb-4">Refine Projection</h4>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  placeholder="For instance: 'Add vintage effects' or 'Include traditional attire'"
                  className="flex-1 bg-neutral-950 border border-neutral-800 px-4 py-2 text-sm focus:border-[#D4AF37] outline-none"
                />
                <button 
                  onClick={handleEdit}
                  disabled={isEditing || !editPrompt}
                  className="px-6 py-2 bg-neutral-100 text-black text-xs font-bold uppercase tracking-widest hover:bg-white disabled:opacity-50"
                >
                  {isEditing ? '...' : 'Apply'}
                </button>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2 uppercase tracking-tighter">Crafted with Excellence by pavan</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="border-l-4 border-[#D4AF37] pl-8">
              <h2 className="text-5xl font-serif mb-2">{selectedEra?.name}</h2>
              <p className="text-[#D4AF37] font-semibold tracking-[0.2em] text-sm uppercase">Temporal Projection Success</p>
            </div>

            <div className="prose prose-invert max-w-none">
              {analysis ? (
                <div className="space-y-6 text-neutral-300 leading-relaxed font-light">
                  <h4 className="text-lg font-serif italic text-[#D4AF37] border-b border-neutral-800 pb-2">Expert Analysis by pavan</h4>
                  <div className="whitespace-pre-wrap">{analysis}</div>
                </div>
              ) : (
                <div className="text-neutral-500 italic flex items-center gap-4">
                  <div className="w-8 h-[1px] bg-neutral-800"></div>
                  Our expert analysis awaits your request. Kindly click 'Analyze Artifact' above.
                </div>
              )}
            </div>

            <div className="bg-neutral-900 p-6 border border-neutral-800">
              <p className="text-xs text-neutral-500 italic">"Through the passage of time, we preserve the essence of heritage and culture. This portrait beautifully captures the timeless elegance of human expression."</p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
