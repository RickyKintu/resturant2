import Link from "next/link";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t mt-auto"
      style={{ background: "var(--dark-nav)", borderColor: "var(--border)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-gold text-xl">✦</span>
              <span
                className="text-foreground font-semibold text-base tracking-widest uppercase"
                style={{ letterSpacing: "0.15em" }}
              >
                Soy Amazing
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Autentisk asiatisk fusion i hjärtat av Stockholm. En kulinarisk
              resa du aldrig glömmer.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="text-gold text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ letterSpacing: "0.15em" }}
            >
              Navigation
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Startsida" },
                { href: "/Booking", label: "Boka Bord" },
                { href: "/Contact", label: "Kontakt" },
                { href: "/Admin", label: "Admin" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-gold text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ letterSpacing: "0.15em" }}
            >
              Kontakt
            </h3>
            <ul className="space-y-2 text-muted text-sm">
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">📍</span>
                <span>Birger Jarlsgatan 3, 111 45 Stockholm</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold">📞</span>
                <a
                  href="tel:0702354671"
                  className="hover:text-gold transition-colors"
                >
                  070-235 46 71
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold">✉️</span>
                <a
                  href="mailto:soyamazing@info.se"
                  className="hover:text-gold transition-colors"
                >
                  soyamazing@info.se
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">🕐</span>
                <span>
                  Mån–Sön: 17:00–23:00
                  <br />
                  Sittningar: 18:00 & 21:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-muted text-xs">
            © {year} Soy Amazing. Alla rättigheter förbehållna.
          </p>
          <p className="text-muted text-xs">
            Dina uppgifter hanteras enligt{" "}
            <Link href="/Contact" className="text-gold hover:underline">
              GDPR
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};
