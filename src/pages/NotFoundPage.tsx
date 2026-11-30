import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="subpage min-h-[70vh] flex items-center justify-center">
      <div className="text-center space-y-4 max-w-md">
        <span className="section-kicker">404 · Scene Not Found</span>
        <h1 className="subpage-title">Frame Out of Bounds</h1>
        <p className="subpage-lead mx-auto">
          The page you requested doesn't exist. It may have moved, or the link may be mistyped.
        </p>
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <Link to="/" className="primary-editorial-btn">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link to="/#films" className="ghost-editorial-btn subpage-ghost">
            View Films
          </Link>
        </div>
      </div>
    </div>
  );
};
