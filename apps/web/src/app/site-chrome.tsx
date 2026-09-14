import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="DecoUp marketplace home">
        <span className="brand-mark" aria-hidden="true">D</span>
        <span>DecoUp</span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link aria-current="page" className="nav-link nav-link-active" href="/">Marketplace</Link>
        <span className="nav-link nav-muted">Services soon</span>
      </nav>
      <span className="header-state">Browsing as guest</span>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="brand footer-brand"><span className="brand-mark" aria-hidden="true">D</span>DecoUp</span>
      <p>Thoughtful pieces. Clear Seller signals. Local fulfillment.</p>
      <p>Ho Chi Minh City launch preview</p>
    </footer>
  );
}
