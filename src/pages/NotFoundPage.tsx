import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center space-y-4 max-w-md">
        <span className="text-[11px] font-medium tracking-[0.2em] text-zinc-500 uppercase">
          404 &middot; Scene Not Found
        </span>
        <h1 className="text-2xl sm:text-3xl font-display font-medium text-white tracking-tight">
          Frame Out of Bounds
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
          The sequence or page requested does not exist in our commercial production catalog.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase bg-white text-black hover:bg-zinc-200 transition-all active:scale-[0.98]"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
