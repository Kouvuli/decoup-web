import Link from "next/link";

export default function NotFound() {
  return (
      <main className="state-page">
        <p className="eyebrow">Listing unavailable</p>
        <h1>We couldn’t find that Listing.</h1>
        <p>It may have moved or never existed. Browse current Listings to keep exploring.</p>
        <Link className="button button-primary" href="/">
          Browse marketplace
        </Link>
      </main>
  );
}
