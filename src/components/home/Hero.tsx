import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section style={{ marginBottom: '1.75rem' }}>
      {/* Top Text */}
      <div style={{ marginBottom: '1rem' }}>
        <div className="badge">
          <span>★ 5</span>
          <span>Superhost</span>
        </div>
        <h1
          style={{
            fontSize: '2.1rem',
            marginTop: '0.75rem',
            marginBottom: '0.25rem',
            color: '#FFD700',
          }}
        >
          La Casa de Alamo
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#FFFFFF', }}>
          San Antonio/Lackland AFB, TX · 2-Story Fenced Brick · 16 guests
          11 beds · 5 bedrooms · 3.5 baths
        </p>
      </div>

      {/* Image Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* CROPPED IMAGE WRAPPER */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 550, // adjustable crop height
            borderTopLeftRadius: '1rem',
            borderTopRightRadius: '1rem',
            overflow: 'hidden',
            background: '#000',
          }}
        >
          <Image
            src="/images/main-photo.jpg"
            alt="Main view of La Casa de Alamo"
            fill
            priority
            style={{
              objectFit: 'cover',
              objectPosition: 'center 70%', // crop top ~40%
            }}
          />
        </div>


        {/* Text under image */}
        <div
          style={{
            padding: '1rem 1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div>

            {/* All-Inclusive Badge */}
            <span
              style={{
                display: 'inline-block',
                background: 'var(--accent)',        // deep purple bubble
                color: '#E8C547',                   // rich gold text
                fontWeight: 700,                    // bolder
                fontSize: '0.85rem',                // larger
                padding: '0.4rem 1rem',             // bigger bubble
                borderRadius: '999px',
                //border: '2px solid rgba(255, 215, 0, 0.4)',
                marginBottom: '0.4rem',
                letterSpacing: '0.01em',
                boxShadow: '0 3px 8px rgba(0,0,0,0.15)',  // premium soft shadow
              }}
            >
              All-Inclusive Stay!
            </span>

            <p style={{ fontWeight: 600, margin: 0 }}>
              Your favorite San Antonio escape!
            </p>

            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              Room for everyone. Quick access to SeaWorld, Fiesta Texas, and shops.
              Comfortable, clean, and fully equipped.
            </p>
          </div>

          <Link href="/booking">
            <button className="btn">Check Availability</button>
          </Link>
        </div>
      </div>
    </section>
  );

}
