
import React from 'react';

const Spinner: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600"></div>
    <p className="ml-4 text-slate-600">Analyzing sources...</p>
  </div>
);

export default Spinner;
