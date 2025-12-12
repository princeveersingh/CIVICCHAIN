import React from 'react';
import { Report, ReportCategory } from '../types';
import { AlertTriangle } from 'lucide-react';

interface ProblemMapProps {
  reports: Report[];
}

// A simplified visual representation of "Problem Zones" since we don't have a real map API key for this demo.
// It groups reports by inferred location areas.
const ProblemMap: React.FC<ProblemMapProps> = ({ reports }) => {
  // Mock grouping logic
  const zones = [
    { name: "Downtown / Central", reports: reports.filter((_, i) => i % 3 === 0) },
    { name: "North District", reports: reports.filter((_, i) => i % 3 === 1) },
    { name: "West End Industrial", reports: reports.filter((_, i) => i % 3 === 2) },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Live Problem Zones</h2>
            <p className="text-gray-500 mb-6">Real-time heat map of reported infrastructure failures.</p>
            
            {/* Simulated Map Container */}
            <div className="relative w-full h-96 bg-slate-100 rounded-xl overflow-hidden border border-gray-200">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10" style={{ 
                    backgroundImage: 'radial-gradient(#94a3b8 2px, transparent 2px)', 
                    backgroundSize: '20px 20px' 
                }}></div>

                {/* Simulated Pins */}
                {zones.map((zone, idx) => (
                    <div 
                        key={idx}
                        className="absolute flex flex-col items-center group cursor-pointer hover:z-10 transition-all"
                        style={{ 
                            top: `${30 + idx * 20}%`, 
                            left: `${20 + idx * 25}%` 
                        }}
                    >
                         <div className="relative">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg text-white font-bold
                                ${zone.reports.length > 5 ? 'bg-red-500 animate-pulse' : 'bg-orange-500'}`}>
                                {zone.reports.length}
                            </div>
                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white p-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 text-xs">
                                <h4 className="font-bold text-gray-900 mb-1">{zone.name}</h4>
                                <p className="text-gray-600">{zone.reports.length} active issues</p>
                                <div className="mt-2 flex flex-wrap gap-1">
                                    {zone.reports.slice(0,3).map(r => (
                                        <span key={r.id} className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 text-[10px]">{r.category}</span>
                                    ))}
                                </div>
                            </div>
                         </div>
                    </div>
                ))}
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {zones.map((zone, idx) => (
                 <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-gray-800">{zone.name}</h3>
                        {zone.reports.length > 3 && <AlertTriangle className="w-4 h-4 text-red-500" />}
                    </div>
                    <div className="space-y-2">
                        {zone.reports.slice(0, 2).map(r => (
                            <div key={r.id} className="text-sm bg-gray-50 p-2 rounded">
                                <span className="block font-medium text-gray-900 truncate">{r.title}</span>
                                <span className="text-xs text-gray-500">{r.category}</span>
                            </div>
                        ))}
                    </div>
                 </div>
             ))}
        </div>
    </div>
  );
};

export default ProblemMap;
