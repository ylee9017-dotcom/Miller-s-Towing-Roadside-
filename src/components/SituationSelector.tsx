import { useState } from 'react';
import {
  AlertTriangle,
  BatteryCharging,
  CircleOff,
  KeyRound,
  Fuel,
  Compass,
  Phone,
  ChevronDown,
} from 'lucide-react';
import { BUSINESS, SITUATIONS } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

const ICON_MAP = {
  accident: AlertTriangle,
  'wont-start': BatteryCharging,
  'flat-tire': CircleOff,
  'locked-out': KeyRound,
  'out-of-fuel': Fuel,
  'stuck-ditch': Compass,
};

export function SituationSelector() {
  const [selectedId, setSelectedId] = useState<string>(SITUATIONS[0].id);
  const telHref = buildTelHref(BUSINESS.phone);

  function handleSelect(id: string, label: string) {
    setSelectedId(id);
    pushTrackingEvent('situation_select', 'situation_tiles', { label });
  }

  return (
    <section
      id="situations"
      className="bg-[var(--white)] py-16 text-[var(--navy-deep)] sm:py-20"
      aria-labelledby="situations-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[var(--slate)]">Interactive Dispatch Guide</p>
          <h2
            id="situations-heading"
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--navy-deep)] sm:text-4xl"
          >
            What&apos;s happening with your vehicle?
          </h2>
          <p className="mt-3 text-base text-[var(--slate)]">
            Choose your situation for an immediate safety tip, what our truck brings, and the
            fastest way to reach dispatch. All six guides remain readable directly below.
          </p>
        </div>

        {/* 6 Interactive Situation Tiles */}
        <div
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          role="group"
          aria-label="Select your roadside situation"
        >
          {SITUATIONS.map((item) => {
            const Icon = ICON_MAP[item.id as keyof typeof ICON_MAP] || AlertTriangle;
            const isActive = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelect(item.id, item.label)}
                className={`flex min-h-[88px] flex-col items-start justify-between rounded-xl border p-4 text-left transition-all duration-150 ${
                  isActive
                    ? 'border-[var(--orange)] bg-[var(--navy-deep)] text-[var(--white)] shadow-md'
                    : 'border-[var(--gray-light)] bg-[var(--ice)] text-[var(--navy-deep)] hover:border-[var(--navy)] hover:bg-[var(--white)]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${isActive ? 'text-[var(--orange)]' : 'text-[var(--navy)]'}`}
                  aria-hidden="true"
                />
                <span className="font-display mt-3 text-sm font-bold leading-snug">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* ALL 6 tailored answers remain in the HTML DOM via native <details>/<summary> */}
        <div className="mt-6 space-y-3">
          {SITUATIONS.map((item) => {
            const isActive = selectedId === item.id;
            return (
              <details
                key={item.id}
                open={isActive}
                onToggle={(e) => {
                  const target = e.currentTarget;
                  if (target.open && selectedId !== item.id) {
                    setSelectedId(item.id);
                    pushTrackingEvent('situation_select', 'situation_details', {
                      label: item.label,
                    });
                  }
                }}
                className={`rounded-xl border transition-colors ${
                  isActive
                    ? 'border-[var(--orange)] bg-[var(--navy)] text-[var(--white)]'
                    : 'border-[var(--gray-light)] bg-[var(--ice)] text-[var(--navy-deep)]'
                }`}
              >
                <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 py-3.5 font-display text-base font-bold">
                  <span>
                    {item.label}: {item.headline}
                  </span>
                  <ChevronDown
                    className={`accordion-chevron h-5 w-5 shrink-0 ${
                      isActive ? 'text-[var(--orange)]' : 'text-[var(--slate)]'
                    }`}
                    aria-hidden="true"
                  />
                </summary>

                <div
                  className={`grid gap-6 border-t px-5 pb-6 pt-5 md:grid-cols-12 md:items-center ${
                    isActive
                      ? 'border-[var(--slate)]/50 text-[var(--gray-light)]'
                      : 'border-[var(--gray-light)] text-[var(--slate)]'
                  }`}
                >
                  <div className="md:col-span-4">
                    <p
                      className={`text-xs font-bold ${
                        isActive ? 'text-[var(--orange)]' : 'text-[var(--navy)]'
                      }`}
                    >
                      Safety Tip First
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed">{item.safetyTip}</p>
                  </div>

                  <div className="md:col-span-5">
                    <p
                      className={`text-xs font-bold ${
                        isActive ? 'text-[var(--orange)]' : 'text-[var(--navy)]'
                      }`}
                    >
                      What {BUSINESS.name} Will Do
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed">{item.whatWeDo}</p>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-3 md:items-end">
                    <a
                      href={telHref}
                      data-call-tracking="true"
                      data-track-event="call_click"
                      data-track-source={`situation_${item.id}`}
                      onClick={() =>
                        pushTrackingEvent('call_click', `situation_${item.id}`, {
                          service: item.serviceMatch,
                        })
                      }
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--orange)] px-5 text-sm font-extrabold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call {BUSINESS.phone}</span>
                    </a>
                    <a
                      href="#request-tow"
                      className={`text-center text-xs font-semibold underline-offset-4 hover:underline ${
                        isActive ? 'text-[var(--gray-light)]' : 'text-[var(--navy)]'
                      }`}
                    >
                      Or request help online
                    </a>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
