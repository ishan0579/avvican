import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/layout/Preloader";
import Cursor from "@/components/layout/Cursor";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import Manifesto from "@/components/story/Manifesto";
import StoryRail from "@/components/story/StoryRail";
import FilmReel from "@/components/film/FilmReel";
import PropertiesGrid from "@/components/rooms/PropertiesGrid";
import MarqueeGallery from "@/components/gallery/MarqueeGallery";
import Amenities from "@/components/amenities/Amenities";
import Stats from "@/components/stats/Stats";
import Testimonials from "@/components/testimonials/Testimonials";
import BookingFlow from "@/components/booking/BookingFlow";

export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        <Hero />
        <Manifesto />
        <StoryRail />
        <FilmReel />
        <PropertiesGrid />
        <MarqueeGallery />
        <Amenities />
        <Stats />
        <Testimonials />
        <BookingFlow />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
