'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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

// Tiered nightly rate based on length of stay
function getNightlyRate(nights: number): number {
  if (nights <= 0) return 0;
  if (nights <= 6) return 400;
  if (nights <= 10) return 350;
  if (nights <= 14) return 300;
  if (nights <= 21) return 250;
  // 22+ nights (including 30+)
  return 200;
}

export default function BookingSidebar() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(4);

  const nights = calcNights(checkIn, checkOut);
  const nightlyRate = getNightlyRate(nights);
  const subtotal = nights * nightlyRate;
  const totalBeforeTaxes = nights > 0 ? subtotal + CLEANING_FEE : 0;

  // Does selected range overlap blocked dates?
  const rangeOverlapsBlocked = (): boolean => {
    if (!checkIn || !checkOut) return false;
    return checkIn <= BLOCK_END && checkOut >= BLOCK_START;
  };

  const handleCheckAvailabilityClick = () => {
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

    router.push(
      `/booking?checkIn=${encodeURIComponent(checkIn.toISOString())}&checkOut=${encodeURIComponent(checkOut.toISOString())}&guests=${guests}`
    );
  };

  // shared datepicker props (NO minDate here)
  const commonDatePickerProps = {
    dateFormat: 'MMM d, yyyy',
    filterDate: (date: Date) => !isBlockedDate(date),
    className: 'date-input',
  };

  return (
    <aside className="card"> 
      {/* Header price + rating */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.75rem',
        }}
      >
        {/* Left: price */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.25rem',
          }}
        >
          <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            {nightlyRate > 0 ? `$${nightlyRate}` : '$400'}
          </span>
          <span className="text-muted" style={{ fontSize: '0.95rem' }}>
            / night
          </span>
        </div>

        {/* Right: rating */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ fontSize: '0.9rem' }}>★</span>
          <span>5 · New Listing!</span>
        </div>
      </div>

      <p
        className="text-muted"
        style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}
      >
        Stay longer for a discounted rate!
      </p>

      <div className="divider" />

      {/* Dates */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.5rem',
          marginBottom: '0.75rem',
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
            minDate={new Date()} // check-in cannot be in the past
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
            minDate={checkIn || new Date()} // must be after check-in
            {...commonDatePickerProps}
          />
        </div>
      </div>

      {/* Guests */}
      <div className="field" style={{ marginBottom: '1rem' }}>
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

      {/* CTA */}
      <button
        className="btn"
        style={{ width: '100%', opacity: nights > 0 ? 1 : 0.8 }}
        onClick={handleCheckAvailabilityClick}
      >
        Check Availability
      </button>

      <p
        className="text-muted"
        style={{
          fontSize: '0.8rem',
          marginTop: '0.75rem',
          textAlign: 'center',
        }}
      >
        You won&apos;t be charged yet.
      </p>

      <div className="divider" />

      {/* Price breakdown */}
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
          <span>Total (Before Taxes)</span>
          <span>${totalBeforeTaxes.toFixed(2)}</span>
        </div>
      </div>
    </aside>
  );
}
