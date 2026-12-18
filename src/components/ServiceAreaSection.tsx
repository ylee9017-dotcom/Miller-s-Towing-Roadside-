import { useState } from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS } from '../data/siteContent';
import { hasRealValue } from '../utils/dispatch';

export function ServiceAreaSection() {
  const [activeAreaId, setActiveAreaId] = useState<string>(SERVICE_AREAS[0].id);
  const hasMapEmbed = hasRealValue(BUSINESS.googleMapEmbedUrl);
  const hasReviewLink = hasRealValue(BUSINESS.googleReviewUrl);

  return (
    <section
      id="areas"
      className="bg-[var(--navy-deep)] py-16 text-[var(--white)] sm:py-20"
      aria-labelledby="areas-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[var(--orange)]">Local Coverage Map</p>
          <h2
            id="areas-heading"
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--white)] sm:text-4xl"
          >
            Towing Service Areas Near {BUSINESS.city}
          </h2>
          <p className="mt-3 text-base text-[var(--gray-light)]">
            Dispatch covers {BUSINESS.cityState} and surrounding towns across {BUSINESS.county},
            including daily breakdown calls along {BUSINESS.mainHighways}. Select any pin on the
            radar to highlight local coverage notes.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Radar-ring interactive coverage graphic */}
          <div className="rounded-xl border border-[var(--slate)]/60 bg-[var(--navy)] p-5 lg:col-span-5">
            <div className="relative mx-auto aspect-[4/3.7] w-full max-w-[400px]">
              <svg
                viewBox="0 0 400 370"
                className="h-full w-full"
                role="img"
                aria-label={`Coverage radar showing ${BUSINESS.cityState} and nearby service areas`}
              >
                <defs>
                  <radialGradient id="areaBeacon" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF5B14" stopOpacity="0.28" />
                    <stop offset="60%" stopColor="#FF5B14" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#0B1F3A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="200" cy="185" r="170" fill="url(#areaBeacon)" />
                <circle
                  cx="200"
                  cy="185"
                  r="160"
                  fill="none"
                  stroke="rgba(138,151,168,0.22)"
                  strokeDasharray="5 7"
                />
                <circle
                  cx="200"
                  cy="185"
                  r="112"
                  fill="none"
                  stroke="rgba(255,91,20,0.28)"
                />
                <circle
                  cx="200"
                  cy="185"
                  r="64"
                  fill="none"
                  stroke="rgba(255,91,20,0.45)"
                />
                <line
                  x1="30"
                  y1="185"
                  x2="370"
                  y2="185"
                  stroke="rgba(138,151,168,0.16)"
                />
                <line
                  x1="200"
                  y1="15"
                  x2="200"
                  y2="355"
                  stroke="rgba(138,151,168,0.16)"
                />

                {/* Interactive highway arc lines */}
                <path
                  d="M55 290 Q 170 215 345 95"
                  fill="none"
                  stroke="rgba(138,151,168,0.32)"
                  strokeWidth="2"
                />
                <path
                  d="M78 75 Q 200 185 320 295"
                  fill="none"
                  stroke="rgba(138,151,168,0.22)"
                  strokeWidth="1.5"
                />

                {/* Clickable Orange Pins */}
                {SERVICE_AREAS.map((area) => {
                  const isActive = activeAreaId === area.id;
                  return (
                    <g
                      key={area.id}
                      transform={`translate(${area.pinX}, ${area.pinY})`}
                      className="cursor-pointer"
                      onClick={() => setActiveAreaId(area.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Highlight coverage for ${area.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveAreaId(area.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          r="20"
                          fill="rgba(255,91,20,0.22)"
                          stroke="#FF5B14"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        r={area.primary ? 9 : 7}
                        fill="#FF5B14"
                        stroke="#07142A"
                        strokeWidth="2.5"
                      />
                      <text
                        y={area.pinY < 160 ? -15 : 23}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#E4E8EE'}
                        stroke="#07142A"
                        strokeWidth="4"
                        paintOrder="stroke fill"
                        fontSize="12"
                        fontWeight={isActive ? '700' : '600'}
                        fontFamily="DM Sans, sans-serif"
                      >
                        {area.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <p className="mt-2 text-center text-xs text-[var(--gray)]">
              Long-distance towing from {BUSINESS.city} to {BUSINESS.destinationCity} available by
              quote.
            </p>
          </div>

          {/* Area descriptions + Google Map Embed Placeholder */}
          <div className="space-y-4 lg:col-span-7">
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SERVICE_AREAS.map((area) => {
                const isActive = activeAreaId === area.id;
                return (
                  <li key={area.id} className={area.primary ? 'sm:col-span-2' : undefined}>
                    <button
                      type="button"
                      onClick={() => setActiveAreaId(area.id)}
                      className={`h-full w-full rounded-xl border p-4 text-left transition-colors ${
                        isActive
                          ? 'border-[var(--orange)] bg-[var(--navy)]'
                          : 'border-[var(--slate)]/50 bg-[var(--navy)]/45 hover:border-[var(--gray)]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0 text-[var(--orange)]" aria-hidden="true" />
                        <span className="font-display text-sm font-bold text-[var(--white)]">
                          {area.name}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--gray-light)]">
                        {area.description}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Dispatch Depot & Corridor Card */}
            <div className="overflow-hidden rounded-xl border border-[var(--slate)]/60 bg-[var(--navy)] p-5">
              {hasMapEmbed ? (
                <iframe
                  src={BUSINESS.googleMapEmbedUrl}
                  title={`Service area map for ${BUSINESS.name} in ${BUSINESS.cityState}`}
                  className="h-56 w-full rounded-lg border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--orange)]/15 text-[var(--orange)]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-[var(--white)]">
                        Central Dispatch Yard · {BUSINESS.address}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--gray-light)]">
                        Staged near the I-70 &amp; I-71 junction for direct highway access across{' '}
                        {BUSINESS.county}, Downtown Columbus, and surrounding I-270 corridors.
                      </p>
                    </div>
                  </div>
                  <a
                    href={BUSINESS.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--orange)]/70 px-4 text-xs font-bold text-[var(--orange)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--navy-deep)]"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* Review us on Google link */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[var(--gray)]">
                Neighborhoods &amp; corridors: {BUSINESS.neighborhoods} · {BUSINESS.landmarks}
              </p>
              <a
                href={hasReviewLink ? BUSINESS.googleReviewUrl : '#request-tow'}
                target={hasReviewLink ? '_blank' : undefined}
                rel={hasReviewLink ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--orange)] hover:underline"
              >
                <span>Review us on Google</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
