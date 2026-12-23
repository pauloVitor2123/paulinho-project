import { notFound } from "next/navigation";
import { PhoneCard } from "@/components/phone-card";
import { normalizeCode } from "@/lib/bingo";

export default async function CardPage({ params }: { params: Promise<{ code: string }> }) {
  const code = normalizeCode((await params).code);
  if (!code) notFound();

  return <PhoneCard code={code} />;
}
