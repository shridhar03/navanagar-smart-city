export function SiteFooter() {
  return (
    <footer className="nv-footer">
      <div className="nv-footer__brand">
        <img src="assets/brand/mark.png" alt="" width={32} height={32} />
        <span>Navanagar Smart City</span>
      </div>
      <nav className="nv-footer__links" aria-label="Footer">
        <a href="#residences">Residences</a>
        <a href="#city">City</a>
        <a href="#masterplan">Masterplan</a>
        <a href="#visit">Book a visit</a>
      </nav>
      <p className="nv-footer__note">
        Navanagar is a concept district. Plans, prices and availability shown here are illustrative.
      </p>
    </footer>
  );
}
