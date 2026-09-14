import { browseListings, MarketplaceCatalog, type ListingCondition } from "../modules/marketplace/index";

type HomePageProps = {
  searchParams: Promise<{
    condition?: string | string[];
    query?: string | string[];
  }>;
};

function firstSearchParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const query = firstSearchParam(params.query);
  const requestedCondition = firstSearchParam(params.condition);
  const condition: ListingCondition | "all" =
    requestedCondition === "new" || requestedCondition === "used" ? requestedCondition : "all";

  return (
    <MarketplaceCatalog
      condition={condition}
      listings={browseListings({ condition, query })}
      query={query}
    />
  );
}
