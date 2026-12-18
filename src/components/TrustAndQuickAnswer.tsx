import { Clock, ShieldCheck, Navigation, FileCheck2 } from 'lucide-react';
import { BUSINESS } from '../data/siteContent';
import { hasRealValue } from '../utils/dispatch';

const BADGE_PLATES = [
  {
    icon: Clock,
    label: '24/7',
    detail: 'Live phone dispatch day & night',
  },
  {
    icon: ShieldCheck,
    label: 'Licensed & Insured',
    detail: 'PUCO & USDOT registered carrier',
  },
  {
    icon: Navigation,
    label: `${BUSINESS.etaMinutes} Min Avg Arrival`,
    detail: `Across ${BUSINESS.city} corridors`,
  },
  {
    icon: FileCheck2,
    label: 'Upfront Quotes',
    detail: 'Confirmed before hook-up',
  },
];

export function TrustAndQuickAnswer() {
  const showRating = hasRealValue(BUSINESS.googleRating);

  return (
    <>
      {/* Reflective chevron tape divider */}
      <div className="chevron-divider" aria-hidden="true" />

      {/* Section 3: Trust Strip */}
      <section
        className="border-b border-[var(--slate)]/40 bg-[var(--navy)] py-8 sm:py-10"
        aria-label="Service standards"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {BADGE_PLATES.map((plate) => {
              const Icon = plate.icon;
              return (
                <div
                  key={plate.label}
                  className="flex items-center gap-3.5 rounded-lg border border-[var(--slate)]/60 bg-[var(--navy-deep)]/75 px-4 py-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--orange)]/15 text-[var(--orange)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[var(--white)] tabular-nums sm:text-base">
                      {plate.label}
                    </p>
                    <p className="truncate text-xs text-[var(--gray)]">{plate.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {showRating && (
            <p className="mt-4 text-center text-sm font-medium text-[var(--gray-light)]">
              Google rating: <span className="font-bold text-[var(--white)]">{BUSINESS.googleRating}</span>
            </p>
          )}
        </div>
      </section>

      {/* Section 4: AI-Quotable Quick Answer Box (40-60 words) */}
      <section
        id="quick-answer"
        className="bg-[var(--ice)] py-12 text-[var(--navy-deep)] sm:py-16"
        aria-labelledby="quick-answer-heading"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="reveal-item rounded-xl border border-[var(--gray-light)] bg-[var(--white)] p-6 shadow-sm sm:p-8">
            <h2
              id="quick-answer-heading"
              className="font-display text-lg font-bold text-[var(--navy)] sm:text-xl"
            >
              Quick Answer: Towing &amp; Roadside Help in {BUSINESS.cityState}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--slate)] sm:text-lg">
              {BUSINESS.name} provides 24/7 emergency towing, flatbed transport, heavy-duty
              recovery, motorcycle towing, winching, and roadside assistance across{' '}
              {BUSINESS.cityState}, {BUSINESS.county}, and nearby communities. Average arrival is{' '}
              {BUSINESS.etaMinutes} minutes with upfront quotes confirmed before hook-up. For
              immediate dispatch right now, call{' '}
              <span className="font-bold text-[var(--navy-deep)] tabular-nums">
                {BUSINESS.phone}
              </span>{' '}
              or submit the online request form below.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
