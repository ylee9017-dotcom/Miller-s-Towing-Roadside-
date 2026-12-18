import { Phone, Wrench } from 'lucide-react';
import { BUSINESS } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

export function MobileStickyBar() {
  const telHref = buildTelHref(BUSINESS.phone);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 h-[60px] border-t border-[var(--slate)]/70 bg-[var(--navy-deep)]/96 px-3 py-1.5 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick dispatch actions"
    >
      <div className="grid h-full grid-cols-2 gap-2.5">
        <a
          href={telHref}
          data-call-tracking="true"
          data-track-event="call_click"
          data-track-source="mobile_sticky_bar"
          onClick={() => pushTrackingEvent('call_click', 'mobile_sticky_bar')}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[var(--orange)] text-sm font-extrabold text-[var(--navy-deep)] active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href="#request-tow"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[var(--gray)]/55 bg-[var(--navy)] text-sm font-bold text-[var(--white)] active:scale-[0.98]"
        >
          <Wrench className="h-4 w-4 shrink-0 text-[var(--orange)]" aria-hidden="true" />
          <span>Get a Tow</span>
        </a>
      </div>
    </div>
  );
}
