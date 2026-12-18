import { Check, Minus } from 'lucide-react';
import { BUSINESS, COMPARISON_ROWS, PROOF_CARDS } from '../data/siteContent';

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="bg-[var(--white)] py-16 text-[var(--navy-deep)] sm:py-20"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[var(--slate)]">Standards &amp; Equipment</p>
          <h2
            id="why-heading"
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--navy-deep)] sm:text-4xl"
          >
            Why Drivers in {BUSINESS.city} Choose Us
          </h2>
          <p className="mt-3 text-base text-[var(--slate)]">
            Clear communication, the right truck for your drivetrain, and straightforward billing
            matter most when you are stranded after dark.
          </p>
        </div>

        {/* 6 Proof Cards (verifiable operational practices only) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROOF_CARDS.map((card, idx) => (
            <article
              key={card.title}
              className="reveal-item rounded-xl border border-[var(--gray-light)] bg-[var(--ice)] p-6"
            >
              <span className="font-display text-xs font-bold text-[var(--slate)] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="font-display mt-1.5 text-lg font-bold text-[var(--navy-deep)]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--slate)]">{card.body}</p>
            </article>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-14 overflow-hidden rounded-xl border border-[var(--gray-light)] bg-[var(--white)] shadow-sm">
          <div className="border-b border-[var(--gray-light)] bg-[var(--navy)] px-6 py-4 text-[var(--white)]">
            <h3 className="font-display text-lg font-bold sm:text-xl">
              {BUSINESS.name} vs. Typical Tow Companies
            </h3>
            <p className="mt-0.5 text-xs text-[var(--gray-light)]">
              Side-by-side breakdown of dispatch practices to confirm before booking any tow.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--gray-light)] bg-[var(--ice)] text-xs font-bold text-[var(--navy)]">
                  <th scope="col" className="px-6 py-3.5">
                    Service Standard
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-[var(--navy-deep)]">
                    {BUSINESS.name}
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-[var(--slate)]">
                    Typical Tow Company
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--gray-light)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <th
                      scope="row"
                      className="px-6 py-4 font-display font-bold text-[var(--navy-deep)]"
                    >
                      {row.feature}
                    </th>
                    <td className="px-6 py-4 text-[var(--navy-deep)]">
                      <div className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--orange)]"
                          aria-hidden="true"
                        />
                        <span>{row.us}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--slate)]">
                      <div className="flex items-start gap-2">
                        <Minus
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gray)]"
                          aria-hidden="true"
                        />
                        <span>{row.typical}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
