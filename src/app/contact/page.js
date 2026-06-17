import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactContent from "./ContactContent";

export const metadata = {
  title: "Contact Us — IAIF",
  description: "Get in touch with the Industry-Academia Interaction Forum. Reach out for partnerships, volunteering, or general inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content"><ContactContent /></main>
      <Footer />
    </>
  );
}
