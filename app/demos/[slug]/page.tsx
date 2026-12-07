import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEMOS, getDemo } from "@/lib/demos";
import DemoClient from "./DemoClient";

export function generateStaticParams() {
  return DEMOS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return { title: "Atlas Studio" };
  return {
    title: `${demo.name} — ${demo.category} | Atlas Studio`,
    description: demo.description,
  };
}

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();
  return <DemoClient demo={demo} />;
}
