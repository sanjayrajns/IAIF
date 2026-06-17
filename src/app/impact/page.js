import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImpactContent from "./ImpactContent";

export const metadata = {
  title: "Our Impact — IAIF | Measurable Outcomes",
  description: "Explore IAIF's impact: 50,000+ students impacted, 120+ partner institutions, 500+ industry experts, and measurable outcomes across Bharat.",
};

export default function ImpactPage() {
  return (
    <>
      <Header />
      <main id="main-content"><ImpactContent /></main>
      <Footer />
    </>
  );
}
