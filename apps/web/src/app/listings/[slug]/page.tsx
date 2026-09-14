import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getListing, getListingSlugs, ListingDetail } from "../../../modules/marketplace/index";

type ListingPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getListingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const listing = getListing((await params).slug);
  return listing ? { title: listing.title, description: listing.summary } : { title: "Listing unavailable" };
}

export default async function ListingPage({ params }: ListingPageProps) {
  const listing = getListing((await params).slug);
  if (!listing) notFound();

  return <ListingDetail listing={listing} />;
}
