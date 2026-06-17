import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PartnerContent from "./PartnerContent";

export const metadata = {
  title: "Partner with us — IAIF",
  description: "Partner with IAIF to drive social change, leveraging global expertise and collaborative strategies for impactful solutions in Bharat.",
};

export default function PartnerPage() {
  return (
    <>
      <Header />
      <main>
        <PartnerContent />
      </main>
      <Footer />
    </>
  );
}
