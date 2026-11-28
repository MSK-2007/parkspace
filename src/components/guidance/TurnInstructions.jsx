import React from 'react';
import { ArrowUp, ArrowRight, CornerUpRight, MapPin, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const TurnInstructions = ({ targetSlot }) => {
  const steps = [
    {
      id: 1,
      icon: ArrowUp,
      title: 'Enter via Gate 1 Automated Barrier',
      desc: 'License plate KA-03-NC-4491 recognized by ANPR. Barrier automatically raised.',
      distance: '0m'
    },
    {
      id: 2,
      icon: ArrowUp,
      title: 'Proceed Straight on North Lane',
      desc: 'Drive forward 20 meters following green overhead dynamic LED markers.',
      distance: '20m'
    },
    {
      id: 3,
      icon: CornerUpRight,
      title: 'Turn Right at Pillar B-02',
      desc: `Enter aisle leading towards ${targetSlot?.zone || 'North Wing'}.`,
      distance: '35m'
    },
    {
      id: 4,
      icon: MapPin,
      title: `Slot ${targetSlot?.id || 'A1'} on Left Side`,
      desc: `Park inside bay ${targetSlot?.id || 'A1'}. Ultrasonic sensor will confirm parking within 3 seconds.`,
      distance: targetSlot?.distanceFromGate || '40m'
    }
  ];

  return (
    <div className="p-5 rounded-2xl bg-navy-900 border border-slate-800 shadow-card-dark">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold text-white flex items-center gap-2">
          <span>Turn-by-Turn Guidance Instructions</span>
        </h4>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Est. Travel Time: 45 secs
        </span>
      </div>

      <div className="space-y-3">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isLast = idx === steps.length - 1;

          return (
            <div
              key={step.id}
              className={`flex items-start gap-3.5 p-3 rounded-xl border transition-all ${
                isLast
                  ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-navy-850/80 border-slate-800 text-slate-300'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  isLast ? 'bg-emerald-500 text-navy-950 font-bold' : 'bg-navy-800 text-emerald-400 border border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h5 className="text-xs font-bold text-white">{step.title}</h5>
                  <span className="text-[10px] font-mono text-slate-400">{step.distance}</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {targetSlot?.type === 'EV' && (
        <div className="mt-4 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center gap-3">
          <Zap className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div className="text-xs text-slate-300">
            <strong className="text-emerald-400 font-semibold">EV Charging Ready:</strong> Plug in CCS-2 nozzle upon parking. Charging session will auto-initiate.
          </div>
        </div>
      )}
    </div>
  );
};

export default TurnInstructions;
