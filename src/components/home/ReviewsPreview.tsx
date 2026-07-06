export default function ReviewsPreview() {
  return (
    <section id="reviews" className="card" style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <h3 style={{ fontSize: '1.2rem', marginTop: 0 }}>Guest reviews</h3>
        <span className="text-muted" style={{ fontSize: '0.85rem' }}>
          ★ 5 · New Listing!
        </span>
      </div>

      <div className="reviews-list" style={{ marginTop: '0.75rem' }}>
        <div className="review-card">
          <strong>Joe D. | November 2025</strong>
          <p style={{ margin: '0.35rem 0 0', lineHeight: 1.5 }}>
            “We found ourselves in an emergency situation and needed a safe and clean place for my family for a short two week stay. 
            The La Casa de Alamo approval and check in process eased my stress and we enjoyed our time there. We received the full return of our deposit in a timely manner. 
            We definitely will use this place again in the future. ”
          </p>
        </div>
      </div>
    </section>
  );
}
