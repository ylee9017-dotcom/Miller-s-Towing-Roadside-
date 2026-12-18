import { useState } from 'react';
import { X } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS, SERVICES } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);
  const telHref = buildTelHref(BUSINESS.phone);

  return (
    <>
      <footer className="border-t border-[var(--slate)]/50 bg-[var(--navy-deep)] py-12 text-sm text-[var(--gray-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* NAP column */}
            <div>
              <p className="font-display text-lg font-extrabold text-[var(--white)]">
                {BUSINESS.name}
              </p>
              <address className="mt-3 space-y-1.5 not-italic text-[var(--gray)]">
                <p>{BUSINESS.address}</p>
                <p>{BUSINESS.cityState}</p>
                <p>
                  <a
                    href={telHref}
                    data-call-tracking="true"
                    data-track-event="call_click"
                    data-track-source="footer"
                    onClick={() => pushTrackingEvent('call_click', 'footer')}
                    className="font-semibold text-[var(--orange)] hover:underline tabular-nums"
                  >
                    {BUSINESS.phone}
                  </a>
                </p>
                <p>Hours: Open 24/7 (nights &amp; holidays)</p>
                <p>Email: {BUSINESS.email}</p>
              </address>
            </div>

            {/* Services list */}
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--white)]">Services</h3>
              <ul className="mt-3 space-y-1.5 text-[var(--gray)]">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a href={service.anchor} className="hover:text-[var(--white)] hover:underline">
                      {service.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#winching" className="hover:text-[var(--white)] hover:underline">
                    Winch-Out &amp; Recovery
                  </a>
                </li>
              </ul>
            </div>

            {/* Service areas list */}
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--white)]">Service Areas</h3>
              <ul className="mt-3 space-y-1.5 text-[var(--gray)]">
                {SERVICE_AREAS.map((area) => (
                  <li key={area.id}>
                    <a href="#areas" className="hover:text-[var(--white)] hover:underline">
                      {area.name}
                    </a>
                  </li>
                ))}
                <li>{BUSINESS.county} &amp; {BUSINESS.mainHighways}</li>
              </ul>
            </div>

            {/* Licensing & Legal */}
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--white)]">
                Licensing &amp; Policies
              </h3>
              <ul className="mt-3 space-y-1.5 text-[var(--gray)]">
                <li>Licensed &amp; Insured: {BUSINESS.licensedAndInsured}</li>
                <li>License: {BUSINESS.licenseLine}</li>
                <li>Accepted Payments: {BUSINESS.paymentMethods}</li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => setLegalDoc('privacy')}
                    className="underline-offset-4 hover:text-[var(--white)] hover:underline"
                  >
                    Privacy Policy
                  </button>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('terms')}
                    className="underline-offset-4 hover:text-[var(--white)] hover:underline"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[var(--slate)]/40 pt-6 text-xs text-[var(--gray)] sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
            </p>
            <p>
              {BUSINESS.licenseLine} · Last updated: {BUSINESS.lastUpdated}
            </p>
          </div>
        </div>
      </footer>

      {/* Lightweight accessible modal for Privacy Policy / Terms links */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy-deep)]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[var(--slate)] bg-[var(--navy)] p-6 text-[var(--white)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="legal-modal-title" className="font-display text-xl font-bold">
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button
                type="button"
                aria-label="Close policy dialog"
                onClick={() => setLegalDoc(null)}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--slate)] text-[var(--gray-light)] hover:border-[var(--orange)] hover:text-[var(--white)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--gray-light)]">
              {legalDoc === 'privacy' ? (
                <>
                  <p>
                    {BUSINESS.name} collects your name, callback phone number, pickup location,
                    and vehicle details solely to dispatch towing or roadside assistance and issue
                    itemized receipts.
                  </p>
                  <p>
                    Location coordinates shared via the &ldquo;Use my location&rdquo; button are
                    placed inside the pickup field only and are not stored in browser tracking.
                    Contact {BUSINESS.email} for privacy questions.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All arrival times are estimates subject to traffic, weather, and road closures.
                    Final service pricing is confirmed with the driver or dispatcher before hook-up
                    or roadside work begins.
                  </p>
                  <p>
                    Replace this placeholder summary with your legal counsel&apos;s terms before
                    publishing to production. License line: {BUSINESS.licenseLine}.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
