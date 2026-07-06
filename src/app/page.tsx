import Hero from '@/components/home/Hero';
import Highlights from '@/components/home/Highlights';
import Amenities from '@/components/home/Amenities';
import GalleryPreview from '@/components/home/GalleryPreview';
import ReviewsPreview from '@/components/home/ReviewsPreview';
import BookingSidebar from '@/components/home/BookingSidebar';

export default function HomePage() {
  return (
    <main>
      <section className="container home-layout">
        {/* Left column: main content */}
        <div className="home-main">
          <Hero />
          <Highlights />
          <Amenities />
          <GalleryPreview />
          <ReviewsPreview />
          {/* If you still have HostSection and want it here, just drop it in */}
          {/* <HostSection /> */}
        </div>

        {/* Right column: booking sidebar */}
        <aside className="home-sidebar sticky-sidebar">
          <BookingSidebar />
        </aside>
      </section>
    </main>
  );
}
