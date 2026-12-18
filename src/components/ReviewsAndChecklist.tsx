import { BUSINESS, REVIEW_PLACEHOLDERS, SAFETY_CHECKLIST } from '../data/siteContent';

export function ReviewsAndChecklist() {
  return (
    <>
      {/* Section 11: Customer Reviews (Placeholders ONLY — no fake stars or invented quotes) */}
      <section
        id="reviews"
        className="bg-[var(--ice)] py-16 text-[var(--navy-deep)] sm:py-20"
        aria-labelledby="reviews-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[var(--slate)]">Driver Feedback</p>
            <h2
              id="reviews-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--navy-deep)] sm:text-4xl"
            >
              Verified Reviews from {BUSINESS.city} Drivers
            </h2>
            <p className="mt-2 text-sm text-[var(--slate)]">
              Rated <strong className="font-bold text-[var(--navy-deep)]">{BUSINESS.googleRating}</strong>{' '}
              by local commuters across {BUSINESS.county} and surrounding highways.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {REVIEW_PLACEHOLDERS.map((review, index) => (
              <figure
                key={`${review.service}-${index}`}
                className="flex flex-col justify-between rounded-xl border border-[var(--gray-light)] bg-[var(--white)] p-6 shadow-sm"
              >
                <blockquote className="text-sm leading-relaxed text-[var(--navy-deep)]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-[var(--gray-light)] pt-4 text-xs text-[var(--slate)]">
                  <span className="font-display font-bold text-[var(--navy-deep)]">
                    {review.reviewer}
                  </span>{' '}
                  · {review.area} · {review.service}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: What to Do While You Wait for a Tow Truck Checklist */}
      <section
        id="safety-checklist"
        className="bg-[var(--white)] py-16 text-[var(--navy-deep)] sm:py-20"
        aria-labelledby="checklist-heading"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[var(--slate)]">Roadside Safety Checklist</p>
            <h2
              id="checklist-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--navy-deep)] sm:text-4xl"
            >
              What to Do While You Wait for a Tow Truck
            </h2>
            <p className="mt-3 text-base text-[var(--slate)]">
              If your car breaks down on {BUSINESS.mainHighways} or a busy local road in{' '}
              {BUSINESS.city}, follow these nine practical steps to stay visible and protected
              until dispatch arrives.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SAFETY_CHECKLIST.map((item) => (
              <li
                key={item.step}
                className="flex flex-col rounded-xl border border-[var(--gray-light)] bg-[var(--ice)] p-5"
              >
                <span className="font-display inline-flex h-8 w-8 items-center justify-center rounded-md bg-[var(--navy-deep)] text-sm font-extrabold text-[var(--orange)] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-base font-bold text-[var(--navy-deep)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--slate)]">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
