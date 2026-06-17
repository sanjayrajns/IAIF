import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TransparencyContent from "./TransparencyContent";

export const metadata = {
  title: "Transparency — IAIF | Governance & Accountability",
  description: "IAIF's commitment to transparency: annual reports, financial breakdowns, governance policies, and frequently asked questions.",
};

export default function TransparencyPage() {
  return (
    <>
      <Header />
      <main id="main-content"><TransparencyContent /></main>
      <Footer />
    </>
  );
}
