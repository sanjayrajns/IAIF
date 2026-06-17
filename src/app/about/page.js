import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutContent from "./AboutContent";

export const metadata = {
  title: "About Us — IAIF | Industry-Academia Interaction Forum",
  description:
    "Learn about IAIF's mission, vision, core values, and the distinguished professionals volunteering their expertise to bridge the industry-academia gap in Bharat.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
