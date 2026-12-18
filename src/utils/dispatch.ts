export type ServiceMatchKey =
  | 'emergency-towing'
  | 'flatbed-towing'
  | 'jump-start'
  | 'lockout'
  | 'flat-tire'
  | 'fuel-delivery';

export type TrackingEventName =
  | 'call_click'
  | 'form_start'
  | 'form_submit'
  | 'situation_select'
  | 'whatsapp_click';

export interface TrackingEvent {
  event: TrackingEventName;
  source: string;
  label?: string;
  service?: string;
  timestamp: string;
}

export interface TowRequestFormValues {
  name: string;
  phone: string;
  pickupLocation: string;
  vehicle: string;
  issue: string;
  dropoffLocation: string;
  website: string; // honeypot field
}

export interface TowRequestValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: Partial<Record<keyof TowRequestFormValues, string>>;
}

export const SERVICE_MATCH_SUBHEADS: Record<ServiceMatchKey, string> = {
  'emergency-towing':
    '24/7 emergency towing in Columbus, OH with an average 25-minute arrival — call now for an upfront quote and immediate dispatch.',
  'flatbed-towing':
    'Damage-conscious flatbed towing for AWD, electric, and low-clearance vehicles in Columbus, OH — avg 25-minute arrival, call now.',
  'jump-start':
    'Dead battery in Columbus, OH? Roadside jump start service arrives in 25 minutes on average — call now to get back on the road.',
  lockout:
    'Locked your keys inside? Non-destructive car lockout service in Columbus, OH arrives in 25 minutes on average — call dispatch now.',
  'flat-tire':
    'Flat tire on the shoulder or in a lot? Mobile spare tire change service in Columbus, OH arrives in 25 minutes on average — call now.',
  'fuel-delivery':
    'Out of gas near Columbus, OH? Emergency fuel delivery arrives in 25 minutes on average — call now to reach the nearest station.',
};

export const DEFAULT_HERO_SUBHEAD =
  '24/7 emergency towing, flatbed transport, winching, and roadside help across Columbus, OH with an average 25-minute arrival — call now for an upfront quote.';

export const ALLOWED_SERVICE_KEYS = Object.keys(SERVICE_MATCH_SUBHEADS) as ServiceMatchKey[];

export function parseServiceQuery(search: string): ServiceMatchKey | null {
  if (!search) {
    return null;
  }
  const params = new URLSearchParams(search);
  const raw = (params.get('service') || '').trim().toLowerCase();
  if (ALLOWED_SERVICE_KEYS.includes(raw as ServiceMatchKey)) {
    return raw as ServiceMatchKey;
  }
  return null;
}

export function getHeroSubheadForService(serviceKey: string | null | undefined): string {
  if (!serviceKey) {
    return DEFAULT_HERO_SUBHEAD;
  }
  const normalized = serviceKey.trim().toLowerCase();
  if (ALLOWED_SERVICE_KEYS.includes(normalized as ServiceMatchKey)) {
    return SERVICE_MATCH_SUBHEADS[normalized as ServiceMatchKey];
  }
  return DEFAULT_HERO_SUBHEAD;
}

export function buildTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (cleaned.length >= 7) {
    return `tel:${cleaned}`;
  }
  return `tel:${phone.trim()}`;
}

export function validateTowRequest(values: TowRequestFormValues): TowRequestValidationResult {
  // Honeypot spam detection: real users never fill hidden "website" field
  if (values.website && values.website.trim().length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: {},
    };
  }

  const errors: Partial<Record<keyof TowRequestFormValues, string>> = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const phoneDigits = (values.phone || '').replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone number so dispatch can call you back.';
  }

  if (!values.pickupLocation || values.pickupLocation.trim().length < 4) {
    errors.pickupLocation = 'Enter a street address, cross street, highway mile marker, or tap Use my location.';
  }

  if (!values.vehicle || values.vehicle.trim().length < 2) {
    errors.vehicle = 'Enter your vehicle year, make, or model (e.g., 2021 Subaru Outback).';
  }

  if (!values.issue || values.issue.trim().length === 0) {
    errors.issue = 'Select the issue you need help with.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}

export function formatCoordinates(lat: number, lng: number): string {
  return `GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`;
}

export function hasRealValue(value: string | null | undefined): boolean {
  if (!value) {
    return false;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  return !(trimmed.includes('[') && trimmed.includes(']'));
}

export function buildTrackingEvent(
  event: TrackingEventName,
  source: string,
  extra?: { label?: string; service?: string }
): TrackingEvent {
  return {
    event,
    source,
    ...(extra?.label ? { label: extra.label } : {}),
    ...(extra?.service ? { service: extra.service } : {}),
    timestamp: new Date().toISOString(),
  };
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function pushTrackingEvent(
  event: TrackingEventName,
  source: string,
  extra?: { label?: string; service?: string }
): void {
  if (typeof window === 'undefined') {
    return;
  }
  const payload = buildTrackingEvent(event, source, extra);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload as unknown as Record<string, unknown>);
}
