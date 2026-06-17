import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EditorialIntro from "@/components/EditorialIntro";
import ImpactStats from "@/components/ImpactStats";
import ProgramGrid from "@/components/ProgramGrid";
import StakeholderValue from "@/components/StakeholderValue";
import Testimonial from "@/components/Testimonial";
import ReportCarousel from "@/components/ReportCarousel";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <EditorialIntro />
        <ImpactStats />
        <ProgramGrid />
        <StakeholderValue />
        <Testimonial />
        <ReportCarousel />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
