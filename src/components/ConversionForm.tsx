import { useState, type FormEvent } from 'react';
import { Phone, LocateFixed, CheckCircle2 } from 'lucide-react';
import { BUSINESS, FORM_ISSUE_OPTIONS } from '../data/siteContent';
import {
  buildTelHref,
  formatCoordinates,
  pushTrackingEvent,
  validateTowRequest,
  type TowRequestFormValues,
} from '../utils/dispatch';

const INITIAL_VALUES: TowRequestFormValues = {
  name: '',
  phone: '',
  pickupLocation: '',
  vehicle: '',
  issue: '',
  dropoffLocation: '',
  website: '', // hidden honeypot
};

export function ConversionForm() {
  const [values, setValues] = useState<TowRequestFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof TowRequestFormValues, string>>>({});
  const [formStarted, setFormStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geoNotice, setGeoNotice] = useState<string | null>(null);

  const telHref = buildTelHref(BUSINESS.phone);

  function markFormStart() {
    if (!formStarted) {
      setFormStarted(true);
      pushTrackingEvent('form_start', 'request_tow_form');
    }
  }

  function updateField<K extends keyof TowRequestFormValues>(
    field: K,
    value: TowRequestFormValues[K]
  ) {
    markFormStart();
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleUseMyLocation() {
    markFormStart();
    setGeoNotice(null);

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoNotice('Location services are unavailable in this browser. Type your street or nearest exit.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coordsText = formatCoordinates(
          position.coords.latitude,
          position.coords.longitude
        );
        updateField('pickupLocation', coordsText);
        setGeoNotice('Coordinates added. You can add a landmark or direction if helpful.');
        setLocating(false);
      },
      () => {
        setGeoNotice(
          'Could not read your location. Allow browser location access or type your street/mile marker.'
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validateTowRequest(values);

    if (validation.isSpam) {
      // Silently succeed without pushing analytics for bot submissions
      setSubmitted(true);
      return;
    }

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    pushTrackingEvent('form_submit', 'request_tow_form', {
      service: values.issue,
    });
    setSubmitted(true);
  }

  return (
    <>
      <div className="chevron-divider" aria-hidden="true" />
      <section
        id="request-tow"
        className="bg-[var(--orange)] py-16 text-[var(--navy-deep)] sm:py-20"
        aria-labelledby="request-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left column: high-contrast urgent call banner (navy-deep text on #FF5B14 >= 4.95:1) */}
            <div className="lg:col-span-5">
              <p className="text-sm font-bold text-[var(--navy-deep)]">
                24/7 Dispatch Ready · {BUSINESS.cityState}
              </p>
              <h2
                id="request-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--navy-deep)] sm:text-4xl"
              >
                Need a Tow Truck Right Now?
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-[var(--navy-deep)]">
                Calling is the fastest way to lock in a truck and confirm your upfront quote. For
                non-urgent quotes or when you cannot talk safely, send your pickup details in the
                form.
              </p>

              <a
                href={telHref}
                data-call-tracking="true"
                data-track-event="call_click"
                data-track-source="final_orange_banner"
                onClick={() => pushTrackingEvent('call_click', 'final_orange_banner')}
                className="mt-6 inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-[var(--navy-deep)] px-6 text-xl font-extrabold text-[var(--white)] shadow-lg transition-transform duration-150 hover:bg-[var(--navy)] active:scale-[0.98] sm:w-auto sm:text-2xl tabular-nums"
              >
                <Phone className="h-6 w-6 shrink-0 text-[var(--orange)]" aria-hidden="true" />
                <span>{BUSINESS.phone}</span>
              </a>

              <dl className="mt-8 space-y-2 border-t border-[var(--navy-deep)]/25 pt-5 text-sm font-medium text-[var(--navy-deep)]">
                <div className="flex gap-2">
                  <dt className="font-bold">Business:</dt>
                  <dd>{BUSINESS.name}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-bold">Address:</dt>
                  <dd>{BUSINESS.address}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-bold">Hours:</dt>
                  <dd>Open 24 hours, 7 days a week</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-bold">Payments:</dt>
                  <dd>{BUSINESS.paymentMethods}</dd>
                </div>
              </dl>
            </div>

            {/* Right column: Tow request form card */}
            <div className="rounded-2xl bg-[var(--navy-deep)] p-6 text-[var(--white)] shadow-2xl sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="py-6 text-center" role="status" aria-live="polite">
                  <CheckCircle2
                    className="mx-auto h-12 w-12 text-[var(--orange)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display mt-4 text-2xl font-extrabold text-[var(--white)]">
                    Dispatch Request Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--gray-light)]">
                    Thank you, <strong>{values.name || 'driver'}</strong>. Your request for{' '}
                    <strong>{values.issue || 'roadside service'}</strong> near{' '}
                    <strong>{values.pickupLocation || BUSINESS.cityState}</strong> has been queued
                    with dispatch. For the fastest confirmation and live ETA, call{' '}
                    <a
                      href={telHref}
                      className="font-bold text-[var(--orange)] underline tabular-nums"
                    >
                      {BUSINESS.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(INITIAL_VALUES);
                      setSubmitted(false);
                      setGeoNotice(null);
                    }}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--slate)] px-5 text-sm font-semibold text-[var(--white)] hover:border-[var(--orange)]"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form
                  action={BUSINESS.formEndpoint}
                  method="POST"
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--white)]">
                      Request a Tow or Roadside Service
                    </h3>
                    <p className="mt-1 text-xs text-[var(--gray)]">
                      Send your pickup details below — dispatch confirms ETA and quote before
                      rolling out.
                    </p>
                  </div>

                  {/* Honeypot field hidden from human visitors */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="tow-website">Leave this field blank</label>
                    <input
                      id="tow-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="tow-name" className="block text-xs font-semibold text-[var(--gray-light)]">
                        Your Name *
                      </label>
                      <input
                        id="tow-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'tow-name-error' : undefined}
                        placeholder="First & last name"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[var(--slate)] bg-[var(--navy)] px-3.5 text-sm text-[var(--white)] placeholder:text-[var(--gray)] focus:border-[var(--orange)]"
                      />
                      {errors.name && (
                        <p id="tow-name-error" className="mt-1 text-xs text-[var(--orange)]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="tow-phone" className="block text-xs font-semibold text-[var(--gray-light)]">
                        Callback Phone *
                      </label>
                      <input
                        id="tow-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'tow-phone-error' : undefined}
                        placeholder="(555) 555-5555"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[var(--slate)] bg-[var(--navy)] px-3.5 text-sm text-[var(--white)] placeholder:text-[var(--gray)] focus:border-[var(--orange)] tabular-nums"
                      />
                      {errors.phone && (
                        <p id="tow-phone-error" className="mt-1 text-xs text-[var(--orange)]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="tow-pickup"
                        className="block text-xs font-semibold text-[var(--gray-light)]"
                      >
                        Pickup Location *
                      </label>
                      <button
                        type="button"
                        onClick={handleUseMyLocation}
                        disabled={locating}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--orange)] hover:underline disabled:opacity-60"
                      >
                        <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{locating ? 'Locating…' : 'Use my location'}</span>
                      </button>
                    </div>
                    <input
                      id="tow-pickup"
                      name="pickupLocation"
                      type="text"
                      required
                      value={values.pickupLocation}
                      onChange={(e) => updateField('pickupLocation', e.target.value)}
                      aria-invalid={Boolean(errors.pickupLocation)}
                      aria-describedby={errors.pickupLocation ? 'tow-pickup-error' : undefined}
                      placeholder="Street address, cross street, or highway exit"
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[var(--slate)] bg-[var(--navy)] px-3.5 text-sm text-[var(--white)] placeholder:text-[var(--gray)] focus:border-[var(--orange)]"
                    />
                    {geoNotice && (
                      <p className="mt-1 text-xs text-[var(--gray-light)]">{geoNotice}</p>
                    )}
                    {errors.pickupLocation && (
                      <p id="tow-pickup-error" className="mt-1 text-xs text-[var(--orange)]">
                        {errors.pickupLocation}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="tow-vehicle"
                        className="block text-xs font-semibold text-[var(--gray-light)]"
                      >
                        Vehicle (Year, Make, Model) *
                      </label>
                      <input
                        id="tow-vehicle"
                        name="vehicle"
                        type="text"
                        required
                        value={values.vehicle}
                        onChange={(e) => updateField('vehicle', e.target.value)}
                        aria-invalid={Boolean(errors.vehicle)}
                        aria-describedby={errors.vehicle ? 'tow-vehicle-error' : undefined}
                        placeholder="e.g., 2020 Toyota RAV4 AWD"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[var(--slate)] bg-[var(--navy)] px-3.5 text-sm text-[var(--white)] placeholder:text-[var(--gray)] focus:border-[var(--orange)]"
                      />
                      {errors.vehicle && (
                        <p id="tow-vehicle-error" className="mt-1 text-xs text-[var(--orange)]">
                          {errors.vehicle}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tow-issue"
                        className="block text-xs font-semibold text-[var(--gray-light)]"
                      >
                        Issue / Service Needed *
                      </label>
                      <select
                        id="tow-issue"
                        name="issue"
                        required
                        value={values.issue}
                        onChange={(e) => updateField('issue', e.target.value)}
                        aria-invalid={Boolean(errors.issue)}
                        aria-describedby={errors.issue ? 'tow-issue-error' : undefined}
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[var(--slate)] bg-[var(--navy)] px-3.5 text-sm text-[var(--white)] focus:border-[var(--orange)]"
                      >
                        <option value="">Select an issue…</option>
                        {FORM_ISSUE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.issue && (
                        <p id="tow-issue-error" className="mt-1 text-xs text-[var(--orange)]">
                          {errors.issue}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="tow-dropoff"
                      className="block text-xs font-semibold text-[var(--gray-light)]"
                    >
                      Drop-Off Location (optional)
                    </label>
                    <input
                      id="tow-dropoff"
                      name="dropoffLocation"
                      type="text"
                      value={values.dropoffLocation}
                      onChange={(e) => updateField('dropoffLocation', e.target.value)}
                      placeholder="Repair shop name, address, or leave blank for roadside fix"
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[var(--slate)] bg-[var(--navy)] px-3.5 text-sm text-[var(--white)] placeholder:text-[var(--gray)] focus:border-[var(--orange)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-[var(--orange)] px-6 text-base font-extrabold text-[var(--navy-deep)] transition-transform duration-150 hover:brightness-105 active:scale-[0.98]"
                  >
                    Send Tow Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
