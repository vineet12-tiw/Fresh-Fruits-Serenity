import { Sun, Clock } from 'lucide-react';

export default function BoxContents() {
  return (
    <div className="bg-white rounded-2xl p-5 mb-6 border border-slate-100 shadow-sm">
      <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wider">
        What's inside the 5kg Box?
      </h3>
      
      <div className="space-y-4">
        {/* Layer 1: Ready to Eat */}
        <div className="flex items-start gap-3">
          <div className="p-2 bg-amber-100 text-amber-600 rounded-lg shrink-0">
            <Sun size={18} />
          </div>
          <div>
            <p className="font-semibold text-slate-700 text-sm">50% Semi-Ripened</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Ready to consume within 24 hours of delivery. Perfect for immediate cravings.
            </p>
          </div>
        </div>

        {/* Layer 2: Ripens Later */}
        <div className="flex items-start gap-3">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg shrink-0">
            <Clock size={18} />
          </div>
          <div>
            <p className="font-semibold text-slate-700 text-sm">50% Matured (Raw)</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Ripens naturally in your home over 2-3 days. Ensures zero spoilage and lasting freshness.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}