import HeroSection from "@/components/Hero/HeroSection";
import AboutSection from "@/components/OurStory/OurStorySection";
import LoyaltyCard from "@/components/LoyaltyCard/LoyaltyCard";
import MainCounter from "@/components/CountUp/MainCounter";
import OrderNowSection from "@/components/OrderNowSection/OrderNowSection";
import Map from "@/components/Map/Map";
import Review from "@/components/Reviews/Review";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <LoyaltyCard />
      <MainCounter />
      <OrderNowSection />
      <Map />
      <Review />
    </>
  );
}
