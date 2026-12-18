import { useState } from 'react';
import { Phone, ArrowDown, ShieldCheck, Radio } from 'lucide-react';
import { BUSINESS, GENERATED_IMAGES } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

interface HeroSectionProps {
  subhead: string;
}

export function HeroSection({ subhead }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const telHref = buildTelHref(BUSINESS.phone);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[var(--navy-deep)] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
      aria-labelledby="hero-heading"
    >
      {/* Full-bleed night background photograph (eager + high fetchpriority for LCP) */}
      {!heroImgFailed ? (
        <img
          src={GENERATED_IMAGES.hero}
          alt="Flatbed tow truck with amber roof beacons parked beside a rain-wet multi-lane highway shoulder during blue hour at night"
          width={1920}
          height={1080}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onError={() => setHeroImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          className="absolute inset-0 bg-[var(--navy)]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 40%, rgba(255,91,20,0.22), transparent 55%), linear-gradient(160deg, #07142A 0%, #0B1F3A 60%, #07142A 100%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Measured navy gradient overlay scrim for >= 4.5:1 text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(7,20,42,0.95) 0%, rgba(7,20,42,0.88) 48%, rgba(11,31,58,0.72) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle amber beacon ambient glow */}
      <div
        className="beacon-glow pointer-events-none absolute right-[-8%] top-[-10%] h-[520px] w-[520px] rounded-full opacity-75"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: primary headline, dynamic message-match subhead, CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-sm font-semibold tracking-wide text-[var(--orange)]">
              24-Hour Dispatch · {BUSINESS.county} &amp; {BUSINESS.mainHighways}
            </p>

            <h1 id="hero-heading" className="hero-headline text-[var(--white)]">
              24/7 Towing Service &amp; Roadside Assistance in {BUSINESS.cityState}
            </h1>

            <p
              id="hero-subhead"
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--gray-light)] sm:text-lg"
            >
              {subhead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="beacon-glow-cta inline-flex w-full sm:w-auto">
                <a
                  href={telHref}
                  data-call-tracking="true"
                  data-track-event="call_click"
                  data-track-source="hero_primary_cta"
                  onClick={() => pushTrackingEvent('call_click', 'hero_primary_cta')}
                  className="relative z-10 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-lg bg-[var(--orange)] px-7 text-base font-extrabold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] sm:w-auto tabular-nums"
                >
                  <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS.phone}</span>
                </a>
              </div>

              <a
                href="#request-tow"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--gray)]/55 bg-[var(--navy-deep)]/65 px-6 text-base font-semibold text-[var(--white)] transition-colors duration-150 hover:border-[var(--orange)] hover:bg-[var(--navy)] sm:w-auto"
              >
                <span>Request a Tow</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--gray)] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[var(--orange)]" aria-hidden="true" />
                Licensed &amp; Insured
              </span>
              <span aria-hidden="true">·</span>
              <span>Upfront quote before hook-up</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS.paymentMethods}</span>
            </div>
          </div>

          {/* Right column: Signature Night Dispatch Console glass-navy panel */}
          <div className="flex flex-col lg:col-span-5">
            <aside
              className="dispatch-panel relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-6 sm:p-7"
              aria-label="Dispatch console summary"
            >
              {/* Subtle top orange highlight rail */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[var(--orange)]"
                aria-hidden="true"
              />

              {/* Top row: Dispatch Online pulsing badge */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[var(--white)]">
                  <span
                    className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-[var(--green)]"
                    aria-hidden="true"
                  />
                  <span>Dispatch Online - Available Now</span>
                </div>
                <Radio className="h-4 w-4 shrink-0 text-[var(--gray)]" aria-hidden="true" />
              </div>

              {/* Radar-ring ETA graphic with clear [XX] placeholder */}
              <div className="relative my-5 flex items-center justify-center py-2">
                <div className="relative flex h-52 w-52 items-center justify-center sm:h-56 sm:w-56">
                  <svg
                    viewBox="0 0 220 220"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <circle
                      cx="110"
                      cy="110"
                      r="102"
                      fill="none"
                      stroke="rgba(138,151,168,0.22)"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="80"
                      fill="none"
                      stroke="rgba(255,91,20,0.28)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="58"
                      fill="rgba(255,91,20,0.06)"
                      stroke="rgba(255,91,20,0.4)"
                      strokeWidth="1.25"
                    />
                    <circle
                      className="radar-ping-ring"
                      cx="110"
                      cy="110"
                      r="86"
                      fill="none"
                      stroke="rgba(255,91,20,0.45)"
                      strokeWidth="1.5"
                    />
                    <circle
                      className="radar-ping-ring-delay"
                      cx="110"
                      cy="110"
                      r="86"
                      fill="none"
                      stroke="rgba(255,91,20,0.3)"
                      strokeWidth="1"
                    />
                    {/* Crosshair axes */}
                    <line
                      x1="110"
                      y1="10"
                      x2="110"
                      y2="210"
                      stroke="rgba(138,151,168,0.12)"
                      strokeWidth="1"
                    />
                    <line
                      x1="10"
                      y1="110"
                      x2="210"
                      y2="110"
                      stroke="rgba(138,151,168,0.12)"
                      strokeWidth="1"
                    />
                    {/* Coverage sector pins */}
                    <circle cx="168" cy="54" r="3.5" fill="#FF5B14" />
                    <circle cx="52" cy="158" r="3.5" fill="#FF5B14" />
                    <circle cx="162" cy="166" r="3" fill="#8A97A8" />
                  </svg>

                  <div className="relative z-10 text-center">
                    <span className="block text-xs font-medium text-[var(--gray)]">
                      Avg Arrival
                    </span>
                    <span className="font-display block text-3xl font-extrabold tracking-tight text-[var(--white)] tabular-nums sm:text-4xl">
                      {BUSINESS.etaMinutes} min
                    </span>
                    <span className="mt-1 block text-xs font-medium text-[var(--orange)]">
                      {BUSINESS.city} Zone
                    </span>
                  </div>
                </div>
              </div>

              {/* Dispatch metadata rows + one-tap Call button */}
              <div className="space-y-4 border-t border-[var(--slate)]/50 pt-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-[var(--gray)]">Coverage</p>
                    <p className="mt-0.5 font-semibold text-[var(--white)]">
                      {BUSINESS.cityState}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--gray)]">Hours</p>
                    <p className="mt-0.5 font-semibold text-[var(--white)]">
                      24/7 Nights &amp; Holidays
                    </p>
                  </div>
                </div>

                <a
                  href={telHref}
                  data-call-tracking="true"
                  data-track-event="call_click"
                  data-track-source="hero_dispatch_panel"
                  onClick={() => pushTrackingEvent('call_click', 'hero_dispatch_panel')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--orange)] px-5 text-sm font-extrabold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tap to Call Dispatch · {BUSINESS.phone}</span>
                </a>
                <p className="text-center text-xs text-[var(--gray)]">
                  Estimated time varies by traffic, weather, and distance.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
