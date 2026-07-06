export default function Highlights() {
  return (
    <section className="card" style={{ marginBottom: '1.25rem' }}>
      <h2 style={{ fontSize: '1.25rem', marginTop: 0, marginBottom: '0.5rem' }}>
        Why you’ll love this stay
      </h2>
      <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
        Whether you’re here for a quick getaway, a special celebration, or an extended stay, 
        this bright and modern home offers the perfect mix of comfort, 
        convenience, and flexibility. Short-term and long-term stays are both welcome!
      </p>
      <p style={{ fontSize: '0.95rem'}}>Perfect for:</p>
      <ul
        style={{
          marginTop: '0.75rem',
          paddingLeft: '1.1rem',
          fontSize: '0.9rem',
          color: '#374151',
          display: 'grid',
          gap: '0.25rem',
        }}
      >

      
        <li>Couples or solo travelers looking for a peaceful retreat</li>
        <li>Remote workers (dedicated workspace + fast Wi-Fi)</li>
        <li>Families or groups needing extra space</li>
      </ul>

        <p>Ideal for all kinds of occasions:</p>
        
      <ul
        style={{
          marginTop: '0.75rem',
          paddingLeft: '1.1rem',
          fontSize: '0.9rem',
          color: '#374151',
          display: 'grid',
          gap: '0.25rem',
        }}
      >
        <li>Baby showers</li>
        <li>Birthday parties</li>
        <li>High School Graduations</li>
        <li>USAF BMTS & Other Graduations</li>
        <li>Summer parties & day parties (partial-house daytime rentals available)</li>
        <li>Overflow guests when your home is full</li>
        <li>Insurance claim/displacement stays</li>
        <li>Any celebration or gathering!</li>
      </ul>
    </section>
  );
}
