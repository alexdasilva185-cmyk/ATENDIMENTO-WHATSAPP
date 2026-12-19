import { useEffect, useState } from 'react';
import { getBusinessAvailability, type AvailabilityResult } from '../lib/businessHours';

export function AvailabilityStatus() {
  const [availability, setAvailability] = useState<AvailabilityResult>(() =>
    getBusinessAvailability()
  );

  useEffect(() => {
    const update = () => setAvailability(getBusinessAvailability());
    update();
    const intervalId = window.setInterval(update, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center gap-1 text-center"
      aria-live="polite"
    >
      <div className="inline-flex items-center justify-center gap-2 text-[13px] font-medium text-white/95">
        <span
          aria-hidden="true"
          className={`h-2 w-2 shrink-0 rounded-full ${
            availability.isOpen ? 'bg-[#25D366]' : 'bg-amber-400'
          }`}
        />
        <span>{availability.message}</span>
      </div>
      <p className="text-xs text-[#B4B4BC]">{availability.scheduleSummary}</p>
    </div>
  );
}
