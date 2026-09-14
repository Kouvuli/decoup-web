export type ListingCondition = "new" | "used";
export type ListingStatus = "available" | "unavailable" | "removed";

export type PublicListing = {
  slug: string;
  title: string;
  category: string;
  condition: ListingCondition;
  status: ListingStatus;
  priceVnd: number;
  location: string;
  summary: string;
  inventory: {
    kind: "single" | "stocked";
    available: number;
  };
  seller: {
    name: string;
    handle: string;
    memberSince: string;
    completedSales: number;
    verification: {
      claim: string;
      explanation: string;
    };
  };
  fulfillment: ReadonlyArray<{
    label: string;
    detail: string;
  }>;
};

export type ListingFilters = {
  query?: string;
  condition?: ListingCondition | "all";
};

const listings: ReadonlyArray<PublicListing> = [
  {
    slug: "walnut-lounge-chair",
    title: "Walnut lounge chair",
    category: "Furniture",
    condition: "used",
    status: "available",
    priceVnd: 4_850_000,
    location: "District 2, Ho Chi Minh City",
    summary: "Solid walnut frame with newly upholstered linen cushions.",
    inventory: { kind: "single", available: 1 },
    seller: {
      name: "Minh Tran",
      handle: "@minh.home",
      memberSince: "2022",
      completedSales: 38,
      verification: {
        claim: "Government ID checked",
        explanation:
          "DecoUp checked an identity document. This does not guarantee item quality or future conduct.",
      },
    },
    fulfillment: [
      { label: "Seller delivery", detail: "Ho Chi Minh City · 2–4 days" },
      { label: "Pickup", detail: "Arrange a public pickup point with the Seller" },
    ],
  },
  {
    slug: "ceramic-table-lamp",
    title: "Ceramic table lamp",
    category: "Decor",
    condition: "new",
    status: "available",
    priceVnd: 1_290_000,
    location: "District 3, Ho Chi Minh City",
    summary: "Hand-glazed stoneware lamp with a warm linen shade.",
    inventory: { kind: "stocked", available: 6 },
    seller: {
      name: "Mộc Studio",
      handle: "@moc.studio",
      memberSince: "2021",
      completedSales: 214,
      verification: {
        claim: "Business registration checked",
        explanation:
          "DecoUp checked the Seller's business registration. This does not guarantee item quality or future conduct.",
      },
    },
    fulfillment: [
      { label: "Standard delivery", detail: "Ho Chi Minh City · 2–3 days" },
      { label: "Pickup", detail: "Collect from the Seller's District 3 studio" },
    ],
  },
  {
    slug: "reclaimed-oak-shelf",
    title: "Reclaimed oak shelf",
    category: "Furniture",
    condition: "used",
    status: "unavailable",
    priceVnd: 2_100_000,
    location: "Bình Thạnh, Ho Chi Minh City",
    summary: "Wall shelf made from reclaimed oak with visible natural wear.",
    inventory: { kind: "single", available: 0 },
    seller: {
      name: "An Nguyễn",
      handle: "@an.collects",
      memberSince: "2023",
      completedSales: 12,
      verification: {
        claim: "Phone number checked",
        explanation:
          "DecoUp confirmed access to a phone number. This does not verify identity or guarantee item quality.",
      },
    },
    fulfillment: [{ label: "Pickup", detail: "Bình Thạnh public pickup point" }],
  },
  {
    slug: "modular-media-console",
    title: "Modular media console",
    category: "Furniture",
    condition: "new",
    status: "removed",
    priceVnd: 7_600_000,
    location: "Ho Chi Minh City",
    summary: "This Listing is no longer available because it was removed from DecoUp.",
    inventory: { kind: "stocked", available: 0 },
    seller: {
      name: "Seller unavailable",
      handle: "",
      memberSince: "",
      completedSales: 0,
      verification: {
        claim: "No public verification claim",
        explanation: "Verification information is unavailable for this removed Listing.",
      },
    },
    fulfillment: [],
  },
];

export function browseListings(filters: ListingFilters = {}): PublicListing[] {
  const query = filters.query?.trim().toLocaleLowerCase() ?? "";

  return listings.filter(
    (listing) =>
      listing.status !== "removed" &&
      (!filters.condition || filters.condition === "all" || listing.condition === filters.condition) &&
      (!query || `${listing.title} ${listing.category}`.toLocaleLowerCase().includes(query)),
  );
}

export function getListing(slug: string): PublicListing | undefined {
  return listings.find((listing) => listing.slug === slug);
}

export function getListingSlugs(): string[] {
  return listings.map((listing) => listing.slug);
}
