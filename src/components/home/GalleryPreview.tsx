'use client';

import { useState } from 'react';

/* ---------------------------------------------------
   ICONS (Airbnb-style inline SVG)
--------------------------------------------------- */

const BedIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    <path d="M3 7v10" />
    <path d="M21 7v10" />
    <path d="M3 7h18v6H3z" />
    <path d="M12 7v6" />
  </svg>
);

const BunkIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    {/* Frame */}
    <line x1="5" y1="5" x2="5" y2="19" />
    <line x1="19" y1="5" x2="19" y2="19" />

    {/* Top bunk */}
    <rect x="7" y="5" width="10" height="5" rx="1.5" />
    <line x1="7" y1="10" x2="17" y2="10" />

    {/* Bottom bunk */}
    <rect x="7" y="12" width="10" height="5" rx="1.5" />
    <line x1="7" y1="17" x2="17" y2="17" />
  </svg>
);

const TwinIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    {/* Headboard */}
    <rect x="7" y="7" width="10" height="4" rx="1.5" />
    {/* Mattress */}
    <rect x="7" y="11" width="10" height="6" rx="1.5" />
  </svg>
);

const KingIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    {/* Headboard */}
    <rect x="3" y="7" width="18" height="4" rx="1.5" />
    {/* Mattress */}
    <rect x="3" y="11" width="18" height="6" rx="1.5" />
  </svg>
);

const QueenIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    {/* Headboard */}
    <rect x="4" y="7" width="16" height="4" rx="1.5" />
    {/* Mattress */}
    <rect x="4" y="11" width="16" height="6" rx="1.5" />
  </svg>
);

const ShowerIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    {/* Shower arm */}
    <path d="M4 4h10" />
    <path d="M14 4v3" />

    {/* Shower head arc */}
    <path d="M10 7h8" />

    {/* Water drops */}
    <circle cx="12" cy="12" r="1" />
    <circle cx="15" cy="12" r="1" />
    <circle cx="18" cy="12" r="1" />
    <circle cx="13.5" cy="15" r="1" />
    <circle cx="16.5" cy="15" r="1" />
  </svg>
);

const ToiletIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    <path d="M6 3h12v5H6z" />
    <path d="M8 8v6a4 4 0 0 0 8 0V8" />
  </svg>
);

const SinkIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#111827" }}
  >
    {/* Countertop */}
    <rect x="3" y="10" width="18" height="6" rx="1.5" />

    {/* Faucet */}
    <path d="M12 10V7" />
    <path d="M10 7h4" />
  </svg>
);

/* ---------------------------------------------------
   GALLERY IMAGES
--------------------------------------------------- */

const GALLERY_IMAGES = [
  { src: '/images/photo-2.jpg', alt: 'Living area' },
  { src: '/images/photo-3.jpg', alt: 'Bedroom' },
  { src: '/images/photo-6.jpg', alt: 'Living area' },
  { src: '/images/photo-4.jpg', alt: 'Kitchen and bar seating' },
  { src: '/images/photo-8.jpg', alt: 'Kitchen and bar seating' },
  { src: '/images/photo-9.jpg', alt: 'Patio' },
  { src: '/images/photo-10.jpg', alt: 'Bedroom' },
  { src: '/images/photo-11.jpg', alt: 'Kitchen and bar seating' },
  { src: '/images/photo-13.jpg', alt: 'Kitchen and bar seating' },
  { src: '/images/photo-14.jpg', alt: 'Patio' },
  { src: '/images/photo-15.jpg', alt: 'Bedroom' },
  { src: '/images/photo-16.jpg', alt: 'Patio' },
  { src: '/images/photo-17.jpg', alt: 'Patio' },
  { src: '/images/photo-5.jpg', alt: 'Patio' },
  { src: '/images/photo-7.jpg', alt: 'Bedroom' },
  { src: '/images/photo-12.jpg', alt: 'Patio' },
];

/* ---------------------------------------------------
   MAIN COMPONENT
--------------------------------------------------- */

export default function GalleryPreview() {
  const [current, setCurrent] = useState(0);
  const [showRooms, setShowRooms] = useState(false);
  const total = GALLERY_IMAGES.length;

  const goPrev = () =>
    setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));

  const goNext = () =>
    setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));

  /* Bedroom + Bathroom Data */
  const bedrooms = [
    {
      name: "Bedroom 1",
      beds: "2 bunk beds (2 full / 2 twin)",
      sleeps: "Sleeps up to 6",
      location: "Downstairs",
    },
    {
      name: "Bedroom 2",
      beds: "2 twin beds",
      sleeps: "Sleeps up to 2",
      location: "Upstairs",
    },
    {
      name: "Bedroom 3",
      beds: "1 king bed",
      sleeps: "Sleeps up to 3",
      location: "Upstairs",
    },
    {
      name: "Bedroom 4",
      beds: "1 twin + trundle (2 separate twin mattresses)",
      sleeps: "Sleeps up to 3",
      location: "Upstairs",
    },
    {
      name: "Bedroom 5",
      beds: "1 queen bed",
      sleeps: "Sleeps up to 2",
      location: "Upstairs",
    },
  ];

  const bathrooms = [
    {
      name: "Bathroom 1",
      details: "Half bath with sink and toilet",
      location: "Downstairs",
    },
    {
      name: "Bathroom 2",
      details: "Standing shower, toilet, double sinks",
      location: "Downstairs",
    },
    {
      name: "Bathroom 3",
      details: "Bath/shower combo, toilet, single sink",
      location: "Upstairs",
    },
    {
      name: "Bathroom 4",
      details: "Bath/shower combo, toilet, single sink",
      location: "Upstairs",
    },
  ];

  const totalSleeps = bedrooms.reduce(
    (sum, b) => sum + parseInt(b.sleeps.replace(/\D/g, ''), 10),
    0
  );

  const handleToggleRooms = () => {
    setShowRooms((prev) => !prev);
  };

  const handleKeyDownRooms = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setShowRooms((prev) => !prev);
    }
  };

  return (
    <section className="card gallery-card" style={{ marginBottom: '1.25rem' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: '0.5rem',
        }}
      >
        <h2 style={{ fontSize: '1.2rem', marginTop: 0, marginBottom: 0 }}>
          A peek inside
        </h2>
        <span className="text-muted" style={{ fontSize: '0.85rem' }}>
          {current + 1} / {total}
        </span>
      </div>

      {/* GALLERY */}
      <div className="gallery-slider">
        <div
          className="gallery-slider-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {GALLERY_IMAGES.map((img, idx) => (
            <div className="gallery-slide" key={idx}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="gallery-nav-btn gallery-nav-prev"
          onClick={goPrev}
          aria-label="Previous photo"
        >
          ‹
        </button>

        <button
          type="button"
          className="gallery-nav-btn gallery-nav-next"
          onClick={goNext}
          aria-label="Next photo"
        >
          ›
        </button>
      </div>

      <p
        className="text-muted"
        style={{
          fontSize: '0.85rem',
          marginTop: '0.5rem',
          textAlign: 'right',
        }}
      >
        Swipe or use arrows to see more.
      </p>

      {/* Divider */}
      <div className="divider" style={{ margin: '1.25rem 0' }} />

      {/* ROOMS & BEDS - COLLAPSIBLE HEADER */}
      <div
        onClick={handleToggleRooms}
        onKeyDown={handleKeyDownRooms}
        role="button"
        tabIndex={0}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          padding: '0.25rem 0',
          marginBottom: showRooms ? '0.5rem' : 0,
        }}
      >
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>
          Rooms & Beds
        </h2>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.85rem',
            color: '#6B7280',
          }}
        >
          <span>
            {bedrooms.length} bd · {bathrooms.length} ba · sleeps {totalSleeps}
          </span>
          <span
            style={{
              display: 'inline-block',
              transform: showRooms ? 'rotate(90deg)' : 'rotate(0deg)',
              transition: 'transform 0.15s ease-out',
              fontSize: '1.1rem',
            }}
          >
            ›
          </span>
        </div>
      </div>

      {showRooms && (
        <>
          {/* Bedrooms */}
          <h3 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>
            {bedrooms.length} bedrooms{' '}
            <span style={{ color: '#6B7280', fontWeight: 400 }}>
              (sleeps {totalSleeps})
            </span>
          </h3>

          <div
            className="rooms-grid"
            style={{ gap: '1rem', marginBottom: '1.5rem' }}
          >
            {bedrooms.map((b) => (
              <div key={b.name}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.2rem',
                  }}
                >
                  {b.beds.includes('bunk') ? (
                    <BunkIcon />
                  ) : b.beds.includes('king') ? (
                    <KingIcon />
                  ) : b.beds.includes('queen') ? (
                    <QueenIcon />
                  ) : b.beds.includes('twin') ? (
                    <TwinIcon />
                  ) : (
                    <BedIcon />
                  )}

                  <div style={{ fontWeight: 600 }}>{b.name}</div>
                </div>

                <div style={{ color: '#111827' }}>{b.beds}</div>

                <div style={{ color: '#6B7280', fontSize: '0.85rem' }}>
                  {b.sleeps} · {b.location}
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="divider" style={{ margin: '0.75rem 0' }} />

          {/* Bathrooms */}
          <h3 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>
            {bathrooms.length} bathrooms
          </h3>

          <div
            className="bathrooms-grid"
            style={{ gap: '1rem', marginBottom: '0.5rem' }}
          >
            {bathrooms.map((b) => (
              <div key={b.name}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.2rem',
                  }}
                >
                  {b.details.includes('shower') ? <ShowerIcon /> : <SinkIcon />}
                  {b.details.includes('toilet') && <ToiletIcon />}
                  <div style={{ fontWeight: 600 }}>{b.name}</div>
                </div>

                <div style={{ color: '#111827' }}>{b.details}</div>

                <div style={{ color: '#6B7280', fontSize: '0.85rem' }}>
                  {b.location}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
