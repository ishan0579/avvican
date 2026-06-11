import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { properties } from "@/lib/data";
import PropertyDetail from "@/components/property/PropertyDetail";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = properties.find((x) => x.id === id);
  if (!p) return { title: "AVVICAN" };
  return {
    title: `${p.name} · ${p.town} — AVVICAN`,
    description: `${p.name}, ${p.town}. Vivienda vacacional en Gran Canaria con AVVICAN.`,
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);
  if (!property) notFound();
  return <PropertyDetail property={property} />;
}
