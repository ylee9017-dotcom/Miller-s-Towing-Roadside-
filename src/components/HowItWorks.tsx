import { BUSINESS, HOW_IT_WORKS_STEPS } from '../data/siteContent';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[var(--ice)] py-16 text-[var(--navy-deep)] sm:py-20"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[var(--slate)]">Dispatch Process</p>
            <h2
              id="how-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--navy-deep)] sm:text-4xl"
            >
              How Fast Can a Tow Truck Get to Me?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[var(--slate)]">
              Average arrival time in {BUSINESS.city} is{' '}
              <strong className="font-bold text-[var(--navy-deep)]">
                {BUSINESS.etaMinutes} minutes
              </strong>
              . Heavy rush-hour traffic along {BUSINESS.mainHighways}, storms, and distance toward{' '}
              {BUSINESS.county} outskirts can shift that window, so dispatch gives you a current,
              honest ETA before you commit.
            </p>
          </div>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="reveal-item flex flex-col rounded-xl border border-[var(--gray-light)] bg-[var(--white)] p-6 shadow-sm"
            >
              <span className="font-display text-4xl font-extrabold tracking-tight text-[var(--orange)] tabular-nums">
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-[var(--navy-deep)]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--slate)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
