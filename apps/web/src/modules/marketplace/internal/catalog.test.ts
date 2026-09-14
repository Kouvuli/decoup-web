import assert from "node:assert/strict";
import test from "node:test";

import { browseListings, getListing } from "./catalog.ts";

test("anonymous visitors can browse public listing and Seller trust summaries", () => {
  const listings = browseListings({ condition: "used", query: "chair" });

  assert.deepEqual(
    listings.map((listing) => ({
      condition: listing.condition,
      inventory: listing.inventory.kind,
      sellerClaim: listing.seller.verification.claim,
      slug: listing.slug,
      status: listing.status,
    })),
    [
      {
        condition: "used",
        inventory: "single",
        sellerClaim: "Government ID checked",
        slug: "walnut-lounge-chair",
        status: "available",
      },
    ],
  );
});

test("listing details distinguish stock, availability, and removed states", () => {
  assert.deepEqual(
    ["ceramic-table-lamp", "reclaimed-oak-shelf", "modular-media-console"].map((slug) => {
      const listing = getListing(slug);
      return listing && {
        inventory: listing.inventory.kind,
        status: listing.status,
        title: listing.title,
      };
    }),
    [
      { inventory: "stocked", status: "available", title: "Ceramic table lamp" },
      { inventory: "single", status: "unavailable", title: "Reclaimed oak shelf" },
      { inventory: "stocked", status: "removed", title: "Modular media console" },
    ],
  );
});

test("public Seller summaries explain trust signals without exposing private evidence", () => {
  const seller = getListing("walnut-lounge-chair")?.seller;

  assert.ok(seller);
  assert.match(seller.verification.explanation, /does not guarantee item quality or future conduct/i);
  assert.equal("email" in seller, false);
  assert.equal("phone" in seller, false);
  assert.equal("identityEvidence" in seller, false);
});
