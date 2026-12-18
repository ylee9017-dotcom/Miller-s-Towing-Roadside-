import { useState } from 'react';
import {
  Siren,
  Truck,
  Shield,
  Bike,
  BatteryCharging,
  Disc,
  KeyRound,
  Fuel,
  ArrowRight,
  Phone,
  Anchor,
} from 'lucide-react';
import { BUSINESS, GENERATED_IMAGES, SERVICES, type ServiceCardItem } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

const SERVICE_ICONS = {
  siren: Siren,
  truck: Truck,
  shield: Shield,
  bike: Bike,
  battery: BatteryCharging,
  disc: Disc,
  key: KeyRound,
  fuel: Fuel,
};

function ServiceCardVisual({ service }: { service: ServiceCardItem }) {
  const [failed, setFailed] = useState(false);

  if (service.image && !failed) {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-[var(--slate)]/50 bg-[var(--navy-deep)] sm:h-48">
        <img
          src={service.image}
          alt={service.imageAlt || service.title}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-transparent opacity-60"
          aria-hidden="true"
        />
      </div>
    );
  }

  const Icon = SERVICE_ICONS[service.iconName];

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-[var(--slate)]/50 bg-[var(--navy-deep)] sm:h-48"
      aria-hidden="true"
    >
      {/* Subtle coordinate grid & beacon radial matching hero console aesthetic */}
      <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={`glow-${service.id}`} cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#FF5B14" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#FF5B14" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#07142A" stopOpacity="0" />
          </radialGradient>
          <pattern
            id={`grid-${service.id}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(138,151,168,0.09)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#grid-${service.id})`} />
        <circle cx="160" cy="90" r="88" fill={`url(#glow-${service.id})`} />
        <circle
          cx="160"
          cy="90"
          r="56"
          fill="none"
          stroke="rgba(255,91,20,0.28)"
          strokeDasharray="4 6"
        />
        <circle
          cx="160"
          cy="90"
          r="34"
          fill="rgba(11,31,58,0.85)"
          stroke="rgba(255,91,20,0.55)"
          strokeWidth="1.25"
        />
      </svg>
      <Icon className="relative z-10 h-8 w-8 text-[var(--orange)]" strokeWidth={1.75} />
    </div>
  );
}

export function ServicesBento() {
  const telHref = buildTelHref(BUSINESS.phone);

  return (
    <section
      id="services"
      className="angle-top bg-[var(--navy-deep)] pb-20 text-[var(--white)]"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[var(--orange)]">
              Fleet &amp; Roadside Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--white)] sm:text-4xl"
            >
              Towing and Roadside Services in {BUSINESS.city}
            </h2>
            <p className="mt-3 text-base text-[var(--gray)]">
              From passenger sedans on {BUSINESS.mainHighways} to commercial trucks, motorcycles,
              and curbside battery boosts, dispatch sends the equipment matched to your vehicle.
            </p>
          </div>
          <p className="shrink-0 text-sm text-[var(--gray-light)]">
            Need off-road winching?{' '}
            <a href="#winching" className="font-semibold text-[var(--orange)] hover:underline">
              See winch-out recovery
            </a>
          </p>
        </div>

        {/* Asymmetric Bento Grid (8 Service Cards) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const isWide = service.span === 'wide';

            return (
              <article
                key={service.id}
                id={service.id}
                className={`bento-card group flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-[var(--slate)]/55 bg-[var(--navy)] ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : 'md:col-span-1 lg:col-span-1'
                }`}
              >
                <ServiceCardVisual service={service} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[var(--gray)]">
                        {service.kicker}
                      </span>
                      <Icon className="h-5 w-5 shrink-0 text-[var(--orange)]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-2.5 text-xl font-bold text-[var(--white)]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--gray-light)]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--slate)]/40 pt-4">
                    <a
                      href="#request-tow"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--orange)] hover:underline"
                    >
                      <span>Learn more about {service.title.toLowerCase()}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Winch-Out & Recovery feature banner */}
        <article
          id="winching"
          className="mt-6 grid scroll-mt-24 overflow-hidden rounded-xl border border-[var(--slate)]/60 bg-[var(--navy)] lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <img
              src={GENERATED_IMAGES.winchRecovery}
              alt="Steel tow winch cable stretched taut across a wet grassy highway embankment lit by amber spotlights at night"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-64 w-full object-cover lg:h-full"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--orange)]">
              <Anchor className="h-4 w-4" aria-hidden="true" />
              <span>Winch-Out &amp; Off-Road Recovery</span>
            </div>
            <h3 className="font-display mt-2 text-2xl font-bold text-[var(--white)]">
              Stuck in mud, snow, gravel, or a steep embankment?
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--gray-light)] sm:text-base">
              We perform winch-out service and accident recovery towing around {BUSINESS.city} and{' '}
              {BUSINESS.county} using rated steel cables, snatch blocks, and stable pavement
              anchoring. Tell dispatch how far off the roadway your vehicle rests and whether any
              wheels are locked so we send the right rigging on the first call.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={telHref}
                data-call-tracking="true"
                data-track-event="call_click"
                data-track-source="after_services_cta"
                onClick={() => pushTrackingEvent('call_click', 'after_services_cta')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[var(--orange)] px-6 text-sm font-extrabold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Dispatch · {BUSINESS.phone}</span>
              </a>
              <span className="text-xs text-[var(--gray)]">
                Upfront recovery quote based on distance off pavement &amp; rigging.
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
