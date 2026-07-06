'use client';

import { useEffect, useState } from 'react';

export default function PaymentPage() {
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Read ?ref=... from the URL on the client
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    setConfirmationRef(ref);
  }, []);

  const displayRef = confirmationRef ?? 'Unknown';

  // 🔁 replace these with your real payment details
  const zelleAddress = '502-445-3039';
  const cashAppTag = '$JATM1234';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadMessage(null);
    setUploadError(null);
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  const handleUpload = async () => {
    setUploadMessage(null);
    setUploadError(null);

    if (!file) {
      setUploadError('Please choose an image file first.');
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append('file', file);
      // use the real ref if we have it; otherwise blank
      formData.append('ref', confirmationRef || '');

      const res = await fetch('/api/payment-proof', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setUploadError(
          data?.error || 'There was a problem uploading your screenshot.'
        );
        return;
      }

      setUploadMessage('Screenshot uploaded successfully. Thank you!');
      setFile(null);
    } catch (err) {
      console.error(err);
      setUploadError('Unexpected error uploading file. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <main>
      <section
        className="container"
        style={{ paddingBlock: '2rem', display: 'flex', justifyContent: 'center' }}
      >
        <div
          className="card"
          style={{
            maxWidth: '640px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            padding: '1.5rem',
          }}
        >
          <h1 style={{ marginTop: 0, fontSize: '1.6rem' }}>Payment Instructions</h1>

          <p className="text-muted" style={{ fontSize: '0.95rem' }}>
            Thank you for submitting your booking request! Once payment is received,
            your reservation will be confirmed.
          </p>

          {/* Confirmation Number */}
          <div
            style={{
              padding: '0.8rem 1rem',
              borderRadius: '0.5rem',
              background: 'var(--accent-soft)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p style={{ margin: 0, marginBottom: '0.25rem', fontSize: '0.9rem' }}>
              Your confirmation number:
            </p>
            <p
              style={{
                margin: 0,
                fontSize: '1.05rem',
                fontFamily: 'monospace',
                fontWeight: 600,
              }}
            >
              {displayRef}
            </p>
          </div>

          <div className="divider" style={{ margin: '1rem 0' }} />

          {/* Payment Section */}
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>
            Choose a payment method
          </h2>

          {/* Zelle */}
          <div
            style={{
              padding: '1rem',
              border: '1px solid var(--border-subtle)',
              borderRadius: '0.5rem',
              background: '#fff',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Zelle</h3>
            <p className="text-muted" style={{ margin: '0.35rem 0 0.75rem' }}>
              Send payment to the following Zelle address:
            </p>

            <div
              style={{
                padding: '0.6rem 0.9rem',
                background: 'var(--accent-soft)',
                borderRadius: '0.4rem',
                fontFamily: 'monospace',
                fontWeight: 600,
                fontSize: '0.95rem',
              }}
            >
              {zelleAddress}
            </div>
          </div>

          {/* Zelle QR code */}
<div
  style={{
    marginTop: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flexWrap: 'wrap',
  }}
>
  <img
    src="/images/qr-zelle.png"
    alt="Zelle payment QR code"
    style={{
      width: '160px',
      height: '160px',
      objectFit: 'contain',
      borderRadius: '0.5rem',
      border: '1px solid var(--border-subtle)',
      background: '#fff',
    }}
  />
  <p
    className="text-muted"
    style={{ fontSize: '0.85rem', maxWidth: '260px', margin: 0 }}
  >
    You can also scan this QR code in your Zelle app to send payment directly to
    this address.
  </p>
</div>


          {/* Cash App */}
          <div
            style={{
              padding: '1rem',
              border: '1px solid var(--border-subtle)',
              borderRadius: '0.5rem',
              background: '#fff',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Cash App</h3>
            <p className="text-muted" style={{ margin: '0.35rem 0 0.75rem' }}>
              Pay via Cash App using the following tag:
            </p>

            <div
              style={{
                padding: '0.6rem 0.9rem',
                background: 'var(--accent-soft)',
                borderRadius: '0.4rem',
                fontFamily: 'monospace',
                fontWeight: 600,
                fontSize: '0.95rem',
              }}
            >
              {cashAppTag}
            </div>
          </div>

          {/* Screenshot upload */}
          <div className="divider" style={{ margin: '1rem 0' }} />

          <section>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>
              Upload payment screenshot (optional)
            </h2>
            <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              You can upload a screenshot of your Zelle or Cash App payment to help us
              verify your reservation faster.
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{
                  padding: '0.4rem 0.5rem',
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border-subtle)',
                  background: '#fff',
                }}
              />

              <button
                type="button"
                onClick={handleUpload}
                disabled={uploading}
                style={{
                  alignSelf: 'flex-start',
                  padding: '0.5rem 1.1rem',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'var(--accent)',
                  color: 'white',
                  fontWeight: 600,
                  cursor: uploading ? 'default' : 'pointer',
                  opacity: uploading ? 0.7 : 1,
                }}
              >
                {uploading ? 'Uploading…' : 'Upload screenshot'}
              </button>

              {uploadMessage && (
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: '#059669',
                    margin: 0,
                  }}
                >
                  {uploadMessage}
                </p>
              )}

              {uploadError && (
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: '#b91c1c',
                    margin: 0,
                  }}
                >
                  {uploadError}
                </p>
              )}
            </div>
          </section>

          <p className="text-muted" style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
            After sending payment, your booking will be reviewed and marked as confirmed.
            If needed, we may contact you using the email from your booking request.
          </p>
        </div>
      </section>
    </main>
  );
}
