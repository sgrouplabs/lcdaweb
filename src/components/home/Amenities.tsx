export default function Amenities() {
  return (
    <section id="amenities" className="card" style={{ marginBottom: '1.25rem' }}>
      <h2 style={{ fontSize: '1.25rem', marginTop: 0 }}>What this place offers</h2>

      {/* Amenity pills */}
      <div className="amenities" style={{ marginTop: '0.75rem' }}>
        <span>Fast Wi-Fi</span>
        <span>Dedicated workspace</span>
        <span>Covered Patio</span>
        <span>Self Check-In</span>
        <span>Free Parking</span>
        <span>Washer &amp; Dryer</span>
        <span>Full Kitchen</span>
        <span>Smart TV</span>
        <span>Air Conditioning</span>
        <span>Concession Items</span>
        <span>Coffee &amp; Tea Station</span>
      </div>

      {/* Divider */}
      <div className="divider" style={{ marginTop: '1.25rem' }} />

      {/* LOCATION HIGHLIGHTS */}
      <h3 style={{ fontSize: '1rem', marginTop: '0.5rem', marginBottom: '0.35rem' }}>
        Location Highlights
      </h3>
      <ul
        style={{
          marginTop: '0.25rem',
          paddingLeft: '1.1rem',
          fontSize: '0.9rem',
          color: '#374151',
          display: 'grid',
          gap: '0.2rem',
        }}
      >
        <li>Screened-in back porch</li>
        <li>Multiple shopping venues </li>
        <li>Many intimate sections of the home</li>
        <li>7 min drive from Lackland AFB, TX</li>
        <li>15 min drive from SeaWorld San Antonio</li>
        <li>25 min drive to Six Flags Fiesta Texas</li>
        <li>25 min drive to the Alamodome</li>
        <li>30 min drive to the River Walk and The Alamo</li>
      </ul>

      {/* Divider */}
      <div className="divider" style={{ marginTop: '1.25rem' }} />

      {/* CONCIERGE SERVICES */}
      <h3 style={{ fontSize: '1rem', marginTop: '0.5rem', marginBottom: '0.35rem' }}>
        Full-service concierge (optional add-on)
      </h3>
      <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>
        Available upon request for guests who need additional comfort or convenience.
      </p>

      <ul
        style={{
          marginTop: '0.25rem',
          paddingLeft: '1.1rem',
          fontSize: '0.9rem',
          color: '#374151',
          display: 'grid',
          gap: '0.2rem',
        }}
      >
        <li>Round-trip transportation to/from airport, bus, or train station</li>
        <li>DoorDash / Grubhub order coordination</li>
        <li>Personal massages for Him & Her</li>
        <li>Laundry Services</li>
        <li>Catering services for small family gatherings</li>
        <li>Child care services (with vetted providers)</li>
      </ul>

      {/* Divider */}
      <div className="divider" style={{ marginTop: '1.25rem' }} />

       {/* CONCESSION SERVICES */}
      <h3 style={{ fontSize: '1rem', marginTop: '0.5rem', marginBottom: '0.35rem' }}>
        Concession available for convenience
      </h3>
    </section>
  );
}