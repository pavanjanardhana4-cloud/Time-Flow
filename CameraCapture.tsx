
import React, { useRef, useState, useCallback } from 'react';

interface CameraCaptureProps {
  onCapture: (base64: string) => void;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
        setError(null);
      }
    } catch (err) {
      setError("Failed to access camera. Please check permissions.");
    }
  };

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const base64 = canvasRef.current.toDataURL('image/png').split(',')[1];
        onCapture(base64);
        
        // Stop camera
        const stream = videoRef.current.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());
        setIsStreaming(false);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = (event.target?.result as string).split(',')[1];
        onCapture(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-2xl mx-auto">
      <div className="text-center">
        <h2 className="text-4xl font-serif mb-4">Capture Your Essence</h2>
        <p className="text-neutral-400 max-w-md mx-auto">Our atelier requires a clean portrait to begin the temporal projection.</p>
      </div>

      <div className="relative w-full aspect-video bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 shadow-2xl group">
        {!isStreaming ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-neutral-900/80 backdrop-blur-sm z-10">
            <button 
              onClick={startCamera}
              className="px-8 py-3 bg-[#D4AF37] text-black font-semibold uppercase tracking-widest hover:bg-[#c4a030] transition-all"
            >
              Initialize Camera
            </button>
            <span className="text-neutral-600 text-xs">OR</span>
            <label className="cursor-pointer text-sm text-neutral-400 underline uppercase tracking-widest hover:text-white transition-colors">
              Upload Portrait
              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
            </label>
          </div>
        ) : (
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover scale-x-[-1]" />
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {isStreaming && (
        <button 
          onClick={captureFrame}
          className="w-20 h-20 bg-white rounded-full border-8 border-neutral-800 flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
        >
          <div className="w-12 h-12 bg-red-600 rounded-full" />
        </button>
      )}

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
};
