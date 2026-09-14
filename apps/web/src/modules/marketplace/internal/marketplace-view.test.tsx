import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { browseListings, getListing } from "./catalog.ts";
import { ListingDetail, MarketplaceCatalog } from "./marketplace-view.tsx";

test("the anonymous catalog renders condition, inventory, trust, and fulfillment summaries", () => {
  const html = renderToStaticMarkup(
    <MarketplaceCatalog condition="all" listings={browseListings()} query="" />,
  );

  assert.match(html, /Walnut lounge chair/);
  assert.match(html, /Pre-owned/);
  assert.match(html, /One item/);
  assert.match(html, /Government ID checked/);
  assert.match(html, /Seller delivery/);
  assert.doesNotMatch(html, /identity evidence|email address|contact details/i);
});

test("an unavailable Listing announces its state and qualifies its trust signal", () => {
  const listing = getListing("reclaimed-oak-shelf");
  assert.ok(listing);

  const html = renderToStaticMarkup(<ListingDetail listing={listing} />);

  assert.match(html, /role="status"/);
  assert.match(html, /This item is no longer available/);
  assert.match(html, /does not verify identity or guarantee item quality/);
});

test("a removed Listing hides stale Seller and fulfillment details", () => {
  const listing = getListing("modular-media-console");
  assert.ok(listing);

  const html = renderToStaticMarkup(<ListingDetail listing={listing} />);

  assert.match(html, /Listing removed/);
  assert.doesNotMatch(html, /Seller unavailable|Fulfillment options/);
});
