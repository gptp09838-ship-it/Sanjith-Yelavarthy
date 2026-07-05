import React from 'react';
import { useLocation } from 'wouter';

export default function NotFound() {
  const [location] = useLocation();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 font-mono">404 - Not Found</h1>
        <p className="text-muted-foreground font-mono mb-8 uppercase tracking-widest">
          Route <span className="text-primary">{location}</span> offline.
        </p>
        <a 
          href="/" 
          className="px-6 py-3 border border-primary text-primary font-mono text-sm hover:bg-primary hover:text-background transition-colors rounded-sm uppercase tracking-wider"
        >
          Return to Base
        </a>
      </div>
    </div>
  );
}
