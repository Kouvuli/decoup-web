# Web composition and routing

Next.js App Router composition for approved frontend features. DU-17 establishes the public marketplace home and Listing detail routes, composed through the marketplace module's public entry point.

Routes compose domain public entrypoints at `../modules/<domain>/index.ts`; they must not deep-import module internals. The current marketplace data is an isolated UI fixture pending the owner API contract. Keep business decisions in the backend. There is no BFF today; any later server-side session adapter requires an explicit design decision, not duplicated backend logic.
