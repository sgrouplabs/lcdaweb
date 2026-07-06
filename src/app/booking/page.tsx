// @ts-nocheck

'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const CLEANING_FEE = 250;

// Blocked dates
const BLOCK_START = new Date('2025-11-29');
const BLOCK_END = new Date('2026-01-29');

function isBlockedDate(date: Date) {
  return date >= BLOCK_START && date <= BLOCK_END;
}

function calcNights(checkIn: Date | null, checkOut: Date | null): number {
  if (!checkIn || !checkOut) return 0;
  const diffMs = checkOut.getTime() - checkIn.getTime();
  if (diffMs <= 0) return 0;
  return diffMs / (1000 * 60 * 60 * 24);
}

// Same tiered pricing logic as sidebar
function getNightlyRate(nights: number): number {
  if (nights <= 0) return 0;
  if (nights <= 6) return 400;
  if (nights <= 10) return 350;
  if (nights <= 14) return 300;
  if (nights <= 21) return 250;
  return 200; // 22+ nights
}

export default function BookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Parse pre-filled dates/guests from URL query params
  const initialCheckIn = searchParams.get('checkIn')
    ? new Date(searchParams.get('checkIn')!)
    : null;
  const initialCheckOut = searchParams.get('checkOut')
    ? new Date(searchParams.get('checkOut')!)
    : null;
  const initialGuests = searchParams.get('guests')
    ? parseInt(searchParams.get('guests')!, 10)
    : 4;

  const [checkIn, setCheckIn] = useState<Date | null>(initialCheckIn);
  const [checkOut, setCheckOut] = useState<Date | null>(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [referral, setReferral] = useState('');
  const [message, setMessage] = useState('');
  const [intent, setIntent] = useState('');

  // NEW: confirmation number flow
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [existingRef, setExistingRef] = useState('');

  const nights = calcNights(checkIn, checkOut);
  const nightlyRate = getNightlyRate(nights);
  const subtotal = nights * nightlyRate;
  const totalBeforeTaxes = nights > 0 ? subtotal + CLEANING_FEE : 0;

  const rangeOverlapsBlocked = (): boolean => {
    if (!checkIn || !checkOut) return false;
    return checkIn <= BLOCK_END && checkOut >= BLOCK_START;
  };

  // UPDATED: call API route to save to Supabase + send email + get confirmation number
  const handleSubmit = async () => {
    if (!checkIn || !checkOut) {
      alert('Please select both check-in and check-out dates.');
      return;
    }

    if (rangeOverlapsBlocked()) {
      alert(
        'Part of your stay overlaps with unavailable dates (Nov 29, 2025 – Jan 28, 2026). Please adjust your dates.'
      );
      return;
    }

    if (!name || !email) {
      alert('Please enter your name and email so we can contact you.');
      return;
    }

    const payload = {
      name,
      email,
      phone,
      referral,
      message,
      intent,
      guests,
      // send as YYYY-MM-DD so Supabase DATE column likes it
      checkIn: checkIn.toISOString().slice(0, 10),
      checkOut: checkOut.toISOString().slice(0, 10),
      totalBeforeTaxes,
    };

    try {
      const res = await fetch('/api/book-now', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        console.error('Error submitting booking', res.status);
        alert('Something went wrong submitting your request. Please try again.');
        return;
      }

      const data = await res.json();

      if (!data?.confirmationNumber) {
        alert(
          'We received your request, but there was an issue generating a confirmation number.'
        );
        return;
      }

      // Show the confirmation block on the page
      setSubmittedRef(data.confirmationNumber);
    } catch (err) {
      console.error('Error submitting booking', err);
      alert('There was a network error submitting your request. Please try again.');
    }
  };

  const handleExistingSubmit = (e: any) => {
    e.preventDefault();
    const trimmed = existingRef.trim();
    if (!trimmed) return;
    router.push(`/payment?ref=${encodeURIComponent(trimmed)}`);
  };

  // shared datepicker props
  const commonDatePickerProps = {
    dateFormat: 'MMM d, yyyy',
    filterDate: (date: Date) => !isBlockedDate(date),
    className: 'date-input',
  };

  const buttonDisabled = nights <= 0 || rangeOverlapsBlocked();

  return (
    <main>
      <section className="container" style={{ paddingBlock: '2rem' }}>
        <div
          className="property-layout"
          style={{
            alignItems: 'flex-start',
          }}
        >
          {/* Left: booking form */}
          <div
            className="card"
            style={{ gap: '0.75rem', display: 'flex', flexDirection: 'column' }}
          >
            <h1
              style={{
                marginTop: 0,
                marginBottom: '0.5rem',
                fontSize: '1.6rem',
              }}
            >
              Request to book La Casa de Alamo (All-Inclusive)
            </h1>
            <p
              className="text-muted"
              style={{ fontSize: '0.9rem', marginBottom: '1rem' }}
            >
              Choose your dates, number of guests, and share any details about your trip.
              Your price will update automatically based on length of stay.
            </p>

            {/* Dates */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.75rem',
              }}
            >
              <div className="field">
                <label>Check-in</label>
                <DatePicker
                  selected={checkIn}
                  onChange={(date) => {
                    if (date && checkOut && date >= checkOut) {
                      setCheckOut(null);
                    }
                    setCheckIn(date);
                  }}
                  selectsStart
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={new Date()}
                  {...commonDatePickerProps}
                />
              </div>
              <div className="field">
                <label>Check-out</label>
                <DatePicker
                  selected={checkOut}
                  onChange={(date) => setCheckOut(date)}
                  selectsEnd
                  startDate={checkIn}
                  endDate={checkOut}
                  minDate={checkIn || new Date()}
                  {...commonDatePickerProps}
                />
              </div>
            </div>

            {/* Guests */}
            <div className="field" style={{ maxWidth: 220 }}>
              <label>Guests</label>
              <select
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value, 10))}
              >
                {Array.from({ length: 16 }, (_, i) => i + 1).map((g) => (
                  <option key={g} value={g}>
                    {g} guest{g === 1 ? '' : 's'}
                  </option>
                ))}
              </select>
            </div>

            <div className="divider" />

            {/* Guest details */}
            <div className="field">
              <label>Full name</label>
              <input
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Phone Number</label>
              <input
                type="phone"
                placeholder="305-555-1111"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Who referred you to LCdA?</label>
              <input
                type="text"
                placeholder="Referral, Google, Ad, etc."
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
              />
            </div>

            <div className="field">
              <label>Intended Use</label>
              <input
                type="text"
                placeholder="What is the intended use for this house for this stay?"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
              />
            </div>

            {rangeOverlapsBlocked() && (
              <p
                style={{
                  fontSize: '0.8rem',
                  color: '#b91c1c',
                  marginTop: '0.25rem',
                }}
              >
                Your selected dates overlap with blocked dates (Nov 29, 2025 – Jan 28, 2026).
              </p>
            )}

            {/* Confirmation message (after submit) */}
            {submittedRef && (
              <div
                style={{
                  marginTop: '0.75rem',
                  padding: '0.75rem 0.9rem',
                  borderRadius: '0.5rem',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p style={{ margin: 0, marginBottom: '0.35rem', fontSize: '0.9rem' }}>
                  Thank you! We&apos;ve received your request. We&apos;ll reach out within 24
                  hours to confirm availability and next steps.
                </p>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '0.9rem' }}>
                  Your confirmation number:{' '}
                  <span style={{ fontFamily: 'monospace' }}>{submittedRef}</span>
                </p>
                <p
                  style={{
                    margin: 0,
                    marginTop: '0.35rem',
                    fontSize: '0.8rem',
                    color: '#6B7280',
                  }}
                >
                  Keep this handy — you can always return to this page and enter your
                  confirmation number below to jump straight to the payment instructions.
                </p>
              </div>
            )}

            <button
              className="btn"
              style={{
                marginTop: '0.5rem',
                alignSelf: 'flex-start',
                opacity: buttonDisabled ? 0.5 : 1,
              }}
              disabled={buttonDisabled}
              onClick={handleSubmit}
            >
              Continue to Payment
            </button>

            <p className="text-muted" style={{ fontSize: '0.8rem' }}>
              You won&apos;t be charged yet. We&apos;ll review your request and contact you with
              next steps and payment instructions.
            </p>

            {/* Divider between new booking and existing confirmation entry */}
            <div className="divider" style={{ margin: '1.5rem 0 0.75rem' }} />

            {/* EXISTING CONFIRMATION SECTION */}
            <div
              style={{
                padding: '0.75rem 0',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <h2 style={{ fontSize: '1rem', margin: 0 }}>
                Already have a confirmation number?
              </h2>
              <p
                className="text-muted"
                style={{ fontSize: '0.85rem', margin: 0, maxWidth: '32rem' }}
              >
                Enter your confirmation number to go to the payment page with Zelle and Cash
                App details for your stay.
              </p>

              <form
                onSubmit={handleExistingSubmit}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginTop: '0.5rem',
                }}
              >
                <input
                  type="text"
                  value={existingRef}
                  onChange={(e) => setExistingRef(e.target.value)}
                  placeholder="e.g. LCDA-483920"
                  style={{
                    flex: '1 1 180px',
                    minWidth: 0,
                    padding: '0.5rem 0.75rem',
                    borderRadius: '999px',
                    border: '1px solid var(--border-subtle)',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    border: 'none',
                    background: 'var(--accent)',
                    color: 'white',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Continue to payment
                </button>
              </form>
            </div>
          </div>

          {/* Right: price breakdown */}
          <aside className="card sticky-sidebar">
            <h2 style={{ fontSize: '1.1rem', marginTop: 0, marginBottom: '0.75rem' }}>
              Price Breakdown
            </h2>

            <p
              className="text-muted"
              style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}
            >
              {nights > 0
                ? `${nights} night${nights === 1 ? '' : 's'} · ${guests} guest${
                    guests === 1 ? '' : 's'
                  }`
                : 'Select dates to see your total.'}
            </p>

            <div
              style={{
                background: 'rgba(0,0,0,0.04)',
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                marginBottom: '1rem',
              }}
            >
              <p
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-main)',
                  marginBottom: '0.5rem',
                  fontWeight: 600,
                }}
              >
                Nightly rate adjusts for longer stays:
              </p>

              <ul
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  margin: 0,
                  paddingLeft: '1.1rem',
                  lineHeight: 1.5,
                }}
              >
                <li>
                  1–6 nights — <strong>$400</strong>
                </li>
                <li>
                  7–10 nights — <strong>$350</strong>
                </li>
                <li>
                  11–14 nights — <strong>$300</strong>
                </li>
                <li>
                  15–21 nights — <strong>$250</strong>
                </li>
                <li>
                  22+ nights — <strong>$200</strong>
                </li>
              </ul>
            </div>

            <div className="divider" />

            <div style={{ fontSize: '0.9rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.35rem',
                }}
              >
                <span className="text-muted">
                  ${nightlyRate || 0} × {nights || 0} night{nights === 1 ? '' : 's'}
                </span>
                <span>${nights > 0 ? subtotal.toFixed(2) : '0.00'}</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.35rem',
                }}
              >
                <span className="text-muted">Cleaning Fee</span>
                <span>${CLEANING_FEE.toFixed(2)}</span>
              </div>

              <div className="divider" />

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 600,
                }}
              >
                <span>Total before taxes</span>
                <span>${totalBeforeTaxes.toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
