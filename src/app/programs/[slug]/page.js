import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgramDetail from "./ProgramDetail";
import { programs } from "@/data/content";

export async function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return {};
  return {
    title: `${program.title} — IAIF Programs`,
    description: program.shortDesc,
  };
}

export default async function ProgramPage({ params }) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();

  return (
    <>
      <Header />
      <main id="main-content">
        <ProgramDetail program={program} />
      </main>
      <Footer />
    </>
  );
}
