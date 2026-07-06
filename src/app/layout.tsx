import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'La Casa de Alamo · Book Direct',
  description: 'Book a modern San Antonio/Lackland AFB Alamo house, directly with the host.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-header-inner">
            <div className="logo">LA CASA DE ALAMO</div>
            <nav className="nav-links">
              <a href="/">Home</a>
            <a href="/#amenities">Amenities</a>
            <a href="/#reviews">Reviews</a>
              <a href="/booking" className="btn btn-ghost" style={{ paddingInline: '1rem' }}>
                Book Now
              </a>
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="container" style={{ paddingTop: 0, paddingBottom: 0 }}>
            <span>
              © {new Date().getFullYear()} La Casa de Alamo · All-Inclusive · Book direct, no platform fees.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
