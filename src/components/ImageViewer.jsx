import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

const ImageViewer = ({ imageUrl }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="absolute inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center">
      {!hasError ? (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 transform scale-110" 
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
          <img 
            src={imageUrl} 
            alt="Location to guess"
            className="relative z-10 w-full h-full object-contain transition-opacity duration-1000"
            onError={() => setHasError(true)}
          />
          {/* Optional vignette for dramatic effect */}
          <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/40 pointer-events-none" />
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 text-slate-500 animate-fadeIn">
          <ImageOff size={64} className="opacity-50" />
          <p className="text-xl font-medium tracking-wider text-slate-300">Image unavailable</p>
          <p className="text-sm text-slate-400">Try guessing using just the hints!</p>
        </div>
      )}
    </div>
  );
};

export default ImageViewer;
