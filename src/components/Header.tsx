import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

export function Header() {
  const telHref = buildTelHref(BUSINESS.phone);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Section 1: Non-sticky utility bar */}
      <div
        className="w-full border-b border-[var(--slate)]/40 bg-[var(--navy-deep)] text-[var(--gray-light)]"
        role="region"
        aria-label="Service hours and dispatch phone"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 sm:text-sm">
          <p className="truncate font-medium">
            <span className="sm:hidden">24/7 Towing in {BUSINESS.city}</span>
            <span className="hidden sm:inline">
              24/7 Towing &amp; Roadside Assistance in {BUSINESS.city}
            </span>
          </p>
          <a
            href={telHref}
            data-call-tracking="true"
            data-track-event="call_click"
            data-track-source="utility_bar"
            onClick={() => pushTrackingEvent('call_click', 'utility_bar')}
            className="shrink-0 whitespace-nowrap font-semibold text-[var(--orange)] hover:underline tabular-nums"
          >
            {BUSINESS.phone}
          </a>
        </div>
      </div>

      {/* Compact Sticky Header (<= 56px on mobile to honor 15% sticky height budget) */}
      <header className="sticky top-0 z-40 h-[56px] w-full border-b border-[var(--slate)]/40 bg-[var(--navy-deep)]/95 backdrop-blur-md md:h-[68px]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display shrink-0 whitespace-nowrap text-base font-extrabold tracking-tight text-[var(--white)] sm:text-lg md:text-xl"
          >
            <span className="sm:hidden">{BUSINESS.brandShort}</span>
            <span className="hidden sm:inline">{BUSINESS.name}</span>
          </a>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            className="hidden items-center gap-6 text-sm font-medium text-[var(--gray-light)] md:flex"
            aria-label="Primary navigation"
          >
            <a
              href="#services"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[var(--white)]"
            >
              Services
            </a>
            <a
              href="#pricing"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[var(--white)]"
            >
              Pricing
            </a>
            <a
              href="#areas"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[var(--white)]"
            >
              Service Areas
            </a>
            <a
              href="#faq"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[var(--white)]"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: 1 primary click-to-call action */}
          <a
            href={telHref}
            data-call-tracking="true"
            data-track-event="call_click"
            data-track-source="sticky_header"
            onClick={() => pushTrackingEvent('call_click', 'sticky_header')}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--orange)] px-3.5 text-xs font-bold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] sm:min-h-[44px] sm:px-4 sm:text-sm tabular-nums"
            aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phone}`}
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Call Now</span>
            <span className="hidden sm:inline">Call {BUSINESS.phone}</span>
          </a>
        </div>
      </header>
    </>
  );
}
