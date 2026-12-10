import HeroSection from "@/components/Hero/HeroSection";
import AboutSection from "@/components/OurStory/OurStorySection";
import MainCounter from "@/components/CountUp/MainCounter";
import OrderNowSection from "@/components/OrderNowSection/OrderNowSection";
import Map from "@/components/Map/Map";
import Review from "@/components/Reviews/Review";
import SignatureCollection from "@/components/SignatureCollection/SignatureCollection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SignatureCollection />
      <MainCounter />
      <OrderNowSection />
      <Map />
      <Review />
    </>
  );
}
