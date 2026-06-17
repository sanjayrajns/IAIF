import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GetInvolvedContent from "./GetInvolvedContent";

export const metadata = {
  title: "Get Involved — IAIF | Join the Movement",
  description: "Join IAIF as a volunteer expert, partner institution, student, or corporate sponsor. Together, let's build a self-reliant Bharat.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <Header />
      <main id="main-content"><GetInvolvedContent /></main>
      <Footer />
    </>
  );
}
