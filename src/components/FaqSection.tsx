import { ChevronDown, Phone } from 'lucide-react';
import { BUSINESS, FAQ_ITEMS } from '../data/siteContent';
import { buildTelHref, pushTrackingEvent } from '../utils/dispatch';

export function FaqSection() {
  const telHref = buildTelHref(BUSINESS.phone);

  return (
    <section
      id="faq"
      className="bg-[var(--navy-deep)] py-16 text-[var(--white)] sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[var(--orange)]">Direct Answers</p>
            <h2
              id="faq-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--white)] sm:text-4xl"
            >
              Towing &amp; Roadside Assistance FAQs
            </h2>
          </div>
          <p className="shrink-0 text-xs text-[var(--gray)]">
            Last updated: <span className="text-[var(--gray-light)]">{BUSINESS.lastUpdated}</span>
          </p>
        </div>

        {/* 10 Native <details>/<summary> Accordion Items matching JSON-LD FAQPage verbatim */}
        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-xl border border-[var(--slate)]/60 bg-[var(--navy)] transition-colors open:border-[var(--orange)]"
            >
              <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display text-base font-bold text-[var(--white)] sm:px-6">
                <span>{item.question}</span>
                <ChevronDown
                  className="accordion-chevron h-5 w-5 shrink-0 text-[var(--orange)]"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-[var(--slate)]/40 px-5 pb-5 pt-4 text-sm leading-relaxed text-[var(--gray-light)] sm:px-6 sm:text-base">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>

        {/* Post-FAQ Call CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--slate)]/60 bg-[var(--navy)]/75 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold text-[var(--white)]">
              Still have a question or need a tow truck right now?
            </p>
            <p className="mt-1 text-sm text-[var(--gray-light)]">
              Speak directly with 24/7 dispatch serving {BUSINESS.cityState}.
            </p>
          </div>
          <a
            href={telHref}
            data-call-tracking="true"
            data-track-event="call_click"
            data-track-source="after_faq_cta"
            onClick={() => pushTrackingEvent('call_click', 'after_faq_cta')}
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--orange)] px-6 text-sm font-extrabold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] sm:w-auto tabular-nums"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call {BUSINESS.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
