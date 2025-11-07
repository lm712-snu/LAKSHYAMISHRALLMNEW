
import React from 'react';
import { SaltInfo } from '../types';
import BeakerIcon from './icons/BeakerIcon';
import PillIcon from './icons/PillIcon';
import WarningIcon from './icons/WarningIcon';
import BookIcon from './icons/BookIcon';
import InfoIcon from './icons/InfoIcon';

interface ResultsDisplayProps {
  data: SaltInfo;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data }) => {
    
  const getConfidenceColor = (score: number) => {
    if (score > 0.8) return 'bg-green-500';
    if (score > 0.6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Summary Section */}
      <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200">
        <h2 className="text-3xl font-bold text-slate-800 capitalize">{data.query}</h2>
        <p className="mt-4 text-lg text-slate-600">{data.answer}</p>
        <div className="mt-4">
            <label className="text-sm font-medium text-slate-500">Confidence</label>
            <div className="w-full bg-slate-200 rounded-full h-2.5 mt-1">
                <div 
                    className={`${getConfidenceColor(data.confidence_score)} h-2.5 rounded-full`} 
                    style={{ width: `${data.confidence_score * 100}%` }}>
                </div>
            </div>
            <span className="text-sm font-semibold text-slate-600">{(data.confidence_score * 100).toFixed(0)}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chemistry Card */}
        <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200">
          <h3 className="flex items-center text-xl font-semibold text-slate-700"><BeakerIcon /> Chemistry</h3>
          <dl className="mt-4 space-y-2 text-slate-600">
            <div className="flex justify-between">
              <dt className="font-medium">Formula:</dt>
              <dd className="font-mono bg-slate-100 px-2 py-1 rounded">{data.chemistry.formula}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-medium">Molar Mass:</dt>
              <dd className="font-mono">{data.chemistry.molar_mass} g/mol</dd>
            </div>
          </dl>
        </div>

        {/* Clinical Uses Card */}
        <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200">
          <h3 className="flex items-center text-xl font-semibold text-slate-700"><InfoIcon /> Clinical Uses</h3>
          <ul className="mt-4 list-disc list-inside space-y-2 text-slate-600">
            {data.clinical_uses.map((use, index) => (
              <li key={index}>{use}</li>
            ))}
          </ul>
        </div>
      </div>
      
      {/* Doses Card */}
       <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200">
        <h3 className="flex items-center text-xl font-semibold text-slate-700"><PillIcon /> Typical Doses</h3>
        <div className="mt-4 space-y-4">
          {data.typical_doses.map((dose, index) => (
            <div key={index} className="p-3 border-l-4 border-cyan-500 bg-cyan-50 rounded">
              <p className="font-semibold text-cyan-800">{dose.indication}</p>
              <p className="text-slate-700">{dose.dose}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Warnings Card */}
      <div className="p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
        <h3 className="flex items-center text-xl font-semibold text-yellow-800"><WarningIcon /> Warnings & Contraindications</h3>
        <ul className="mt-4 list-disc list-inside space-y-2 text-yellow-700">
          {data.warnings.map((warning, index) => (
            <li key={index}>{warning}</li>
          ))}
        </ul>
      </div>

      {/* Sources Card */}
      <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200">
        <h3 className="flex items-center text-xl font-semibold text-slate-700"><BookIcon /> Sources</h3>
        <div className="mt-4 space-y-4">
          {data.sources.map((source, index) => (
            <div key={index} className="border-t border-slate-200 pt-4">
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">{source.title}</a>
              <blockquote className="mt-2 pl-3 border-l-2 border-slate-300 text-slate-500 italic">
                "{source.excerpt}"
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
