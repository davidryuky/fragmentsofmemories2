
import React from 'react';

interface SanityMeterProps {
    sanity: number;
}

const SanityMeter: React.FC<SanityMeterProps> = ({ sanity }) => {
    const sanityPercentage = Math.max(0, Math.min(100, sanity));

    let barColor = 'bg-stone-400';
    if (sanityPercentage < 60) barColor = 'bg-red-500';
    if (sanityPercentage < 30) barColor = 'bg-red-900 animate-pulse';
    
    return (
        <div className="w-48">
            <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-cinzel text-red-800">Sintonia da Alma</span>
                <span className="text-sm font-semibold text-stone-200">{sanityPercentage}%</span>
            </div>
            <div className="w-full bg-black/50 h-2 border border-red-900/30">
                <div 
                    className={`h-full ${barColor} transition-all duration-1000 ease-out`}
                    style={{ width: `${sanityPercentage}%` }}
                />
            </div>
        </div>
    );
};

export default SanityMeter;
