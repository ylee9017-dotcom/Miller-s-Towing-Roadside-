import { Phone } from 'lucide-react';
import { BUSINESS, PRICING_FACTORS } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

export function PricingSection() {
  const telHref = buildTelHref(BUSINESS.phone);

  return (
    <>
      <div className="chevron-divider-subtle" aria-hidden="true" />
      <section
        id="pricing"
        className="bg-[var(--navy)] py-16 text-[var(--white)] sm:py-20"
        aria-labelledby="pricing-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[var(--orange)]">Pricing Transparency</p>
              <h2
                id="pricing-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--white)] sm:text-4xl"
              >
                How Much Does Towing Cost in {BUSINESS.city}?
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--gray-light)]">
                If you are searching for a cheap tow truck near you, what really protects your
                wallet is fair, upfront pricing explained before the hook-up. Towing totals are set
                by distance, time of day, vehicle type, tow-truck equipment, and recovery
                difficulty.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--slate)]/70 bg-[var(--navy-deep)] p-5 lg:col-span-5">
              <p className="text-xs font-semibold text-[var(--gray)]">Starting Rate / Hook-Up Fee</p>
              <p className="font-display mt-1 text-2xl font-extrabold text-[var(--orange)] tabular-nums">
                {BUSINESS.startingRate}
              </p>
              <p className="mt-1.5 text-xs text-[var(--gray-light)]">
                Plus mileage and any special recovery gear, confirmed verbally before dispatch.
                Accepted payments: {BUSINESS.paymentMethods}.
              </p>
            </div>
          </div>

          {/* Cost Factors Table */}
          <div className="mt-10 overflow-hidden rounded-xl border border-[var(--slate)]/60 bg-[var(--navy-deep)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--slate)]/60 bg-[var(--navy)]/60 text-xs font-bold text-[var(--gray-light)]">
                    <th scope="col" className="px-6 py-4">
                      Cost Factor
                    </th>
                    <th scope="col" className="px-6 py-4">
                      How It Affects Your Quote
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Rate Basis
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--slate)]/40">
                  {PRICING_FACTORS.map((row) => (
                    <tr key={row.factor}>
                      <th
                        scope="row"
                        className="px-6 py-4 font-display font-bold text-[var(--white)]"
                      >
                        {row.factor}
                      </th>
                      <td className="px-6 py-4 text-[var(--gray-light)]">{row.howItAffects}</td>
                      <td className="px-6 py-4 font-semibold text-[var(--orange)] tabular-nums">
                        {row.typicalRange}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Post-pricing Call CTA */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--slate)]/50 bg-[var(--navy-deep)]/60 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-bold text-[var(--white)]">
                Want an exact quote for your pickup and drop-off?
              </p>
              <p className="mt-1 text-sm text-[var(--gray-light)]">
                Have your vehicle model, location, and destination ready — we quote upfront over
                the phone.
              </p>
            </div>
            <a
              href={telHref}
              data-call-tracking="true"
              data-track-event="call_click"
              data-track-source="after_pricing_cta"
              onClick={() => pushTrackingEvent('call_click', 'after_pricing_cta')}
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--orange)] px-6 text-sm font-extrabold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] sm:w-auto tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call for Quote · {BUSINESS.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
