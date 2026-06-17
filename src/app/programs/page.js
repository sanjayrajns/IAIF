import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgramsContent from "./ProgramsContent";

export const metadata = {
  title: "Programs & Initiatives — IAIF",
  description: "Explore IAIF's programs: Ideathons, Hackathons, Project-Based Learning, Expert Lectures, Faculty Development, Curriculum Alignment, and more.",
};

export default function ProgramsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ProgramsContent />
      </main>
      <Footer />
    </>
  );
}
