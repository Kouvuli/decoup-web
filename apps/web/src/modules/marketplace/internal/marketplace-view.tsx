import Link from "next/link";
import React from "react";

import type { ListingCondition, PublicListing } from "./catalog.ts";

const money = new Intl.NumberFormat("vi-VN", { currency: "VND", style: "currency" });

function ProductArt({ listing, large = false }: { listing: PublicListing; large?: boolean }) {
  return (
    <div
      aria-label={`${listing.title}, ${listing.condition} ${listing.category}`}
      className={`product-art art-${listing.slug} ${large ? "product-art-large" : ""}`}
      role="img"
    >
      <span>{listing.category}</span>
    </div>
  );
}

function StatusBadge({ listing }: { listing: PublicListing }) {
  if (listing.status === "unavailable") return <span className="badge badge-muted">No longer available</span>;
  return <span className="badge">{listing.condition === "new" ? "New" : "Pre-owned"}</span>;
}

function InventoryText({ listing }: { listing: PublicListing }) {
  if (listing.status !== "available") return <>Unavailable</>;
  if (listing.inventory.kind === "single") return <>One item</>;
  return <>{listing.inventory.available} in stock</>;
}

function ListingCard({ listing }: { listing: PublicListing }) {
  return (
    <article className="listing-card">
      <Link href={`/listings/${listing.slug}`} className="art-link" aria-label={`View ${listing.title}`}>
        <ProductArt listing={listing} />
      </Link>
      <div className="card-body">
        <div className="card-meta"><StatusBadge listing={listing} /><span>{listing.location.split(",")[0]}</span></div>
        <h2><Link href={`/listings/${listing.slug}`}>{listing.title}</Link></h2>
        <p className="price">{money.format(listing.priceVnd)}</p>
        <div className="seller-line">
          <span className="seller-avatar" aria-hidden="true">{listing.seller.name.charAt(0)}</span>
          <span><strong>{listing.seller.name}</strong><small>{listing.seller.verification.claim}</small></span>
          <span className="verified-dot" aria-label="Verification information available">✓</span>
        </div>
        <div className="inventory-line"><span><InventoryText listing={listing} /></span><span>{listing.fulfillment[0]?.label ?? "Fulfillment unavailable"}</span></div>
      </div>
    </article>
  );
}

export function MarketplaceCatalog({
  condition,
  listings,
  query,
}: {
  condition: ListingCondition | "all";
  listings: PublicListing[];
  query: string;
}) {
  return (
    <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Marketplace · Ho Chi Minh City</p>
            <h1>Find pieces with a <em>past</em> and a place in your future.</h1>
            <p className="hero-text">Browse new and pre-owned furniture, decor, and PC gear with clear condition, inventory, Seller, and fulfillment details.</p>
          </div>
          <div className="hero-note">
            <span aria-hidden="true">⌁</span>
            <p><strong>Know what “verified” means.</strong> Every trust signal explains what DecoUp checked—and what it does not promise.</p>
          </div>
        </section>

        <section className="catalog" aria-labelledby="catalog-heading">
          <div className="catalog-heading">
            <div><p className="eyebrow">Curated locally</p><h2 id="catalog-heading">Explore Listings</h2></div>
            <p>{listings.length} {listings.length === 1 ? "Listing" : "Listings"}</p>
          </div>

          <form className="filters" method="get" role="search">
            <label className="search-field">
              <span className="sr-only">Search Listings</span>
              <span aria-hidden="true">⌕</span>
              <input defaultValue={query} name="query" placeholder="Search furniture, decor, PC gear…" />
            </label>
            <label>
              <span className="sr-only">Condition</span>
              <select defaultValue={condition} name="condition">
                <option value="all">All conditions</option>
                <option value="new">New</option>
                <option value="used">Pre-owned</option>
              </select>
            </label>
            <button className="button button-primary" type="submit">Search</button>
            {(query || condition !== "all") && <Link className="clear-link" href="/">Clear</Link>}
          </form>

          {listings.length ? (
            <div className="listing-grid">{listings.map((listing) => <ListingCard key={listing.slug} listing={listing} />)}</div>
          ) : (
            <div className="empty-state"><span aria-hidden="true">◇</span><h3>No Listings match those filters.</h3><p>Try another term or browse all conditions.</p><Link href="/">Clear filters</Link></div>
          )}
        </section>
    </main>
  );
}

export function ListingDetail({ listing }: { listing: PublicListing }) {
  if (listing.status === "removed") {
    return <main className="state-page"><p className="eyebrow">Listing removed</p><h1>{listing.title}</h1><p>This Listing was removed from DecoUp and cannot be purchased. Seller and fulfillment details are no longer shown.</p><Link className="button button-primary" href="/">Browse available Listings</Link></main>;
  }

  return (
    <main className="detail-shell">
        <Link className="back-link" href="/">← Back to marketplace</Link>
        <div className="detail-grid">
          <ProductArt listing={listing} large />
          <section className="detail-summary" aria-labelledby="listing-title">
            <div className="detail-badges"><StatusBadge listing={listing} /><span className="category-label">{listing.category}</span></div>
            <h1 id="listing-title">{listing.title}</h1>
            <p className="detail-price">{money.format(listing.priceVnd)}</p>
            <p className="detail-description">{listing.summary}</p>

            {listing.status === "unavailable" && <div className="notice" role="status"><strong>This item is no longer available.</strong><span>The Listing remains visible so you can understand its current state.</span></div>}

            <dl className="facts">
              <div><dt>Condition</dt><dd>{listing.condition === "new" ? "New" : "Pre-owned"}</dd></div>
              <div><dt>Inventory</dt><dd><InventoryText listing={listing} /> · {listing.inventory.kind === "single" ? "single item" : "stocked Listing"}</dd></div>
              <div><dt>Location</dt><dd>{listing.location}</dd></div>
            </dl>
          </section>
        </div>

        <div className="detail-lower">
          <section className="panel" aria-labelledby="seller-heading">
            <p className="eyebrow">Seller trust summary</p>
            <div className="seller-profile">
              <span className="seller-avatar seller-avatar-large" aria-hidden="true">{listing.seller.name.charAt(0)}</span>
              <div><h2 id="seller-heading">{listing.seller.name}</h2><p>{listing.seller.handle} · Member since {listing.seller.memberSince}</p></div>
              <p className="sales"><strong>{listing.seller.completedSales}</strong><span>completed sales</span></p>
            </div>
            <div className="verification-box">
              <span className="verification-icon" aria-hidden="true">✓</span>
              <div><h3>{listing.seller.verification.claim}</h3><p>{listing.seller.verification.explanation}</p></div>
            </div>
          </section>

          <section className="panel" aria-labelledby="fulfillment-heading">
            <p className="eyebrow">Before you act</p>
            <h2 id="fulfillment-heading">Fulfillment options</h2>
            <ul className="fulfillment-list">
              {listing.fulfillment.map((option) => <li key={option.label}><span aria-hidden="true">↗</span><div><strong>{option.label}</strong><p>{option.detail}</p></div></li>)}
            </ul>
            <p className="fulfillment-note">Final availability and arrangements are confirmed when you place an Order. Browsing does not reserve this item.</p>
          </section>
        </div>
    </main>
  );
}
