import HeroSection from "@/components/Hero/HeroSection";
import OccasionsSection from "@/components/OccassionsSection/OccassionsSection";
import AboutSection from "@/components/OurStory/OurStorySection";
import SignatureCollection from "@/components/SignatureCollection/SignatureCollection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SignatureCollection />
      <OccasionsSection />
    </>
  );
}
