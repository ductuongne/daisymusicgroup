const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Distribution", href: "#distribution" },
  { label: "About Us", href: "#why-daisy" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-daisy-blue-dark py-12 text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <span className="font-script text-2xl font-bold">
              🌼 Daisy Music Group
            </span>
            <p className="mt-1 text-sm text-primary-foreground/60">Empowering artists worldwide.</p>
          </div>

          <nav className="flex flex-wrap items-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {["Twitter", "Instagram", "YouTube"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Daisy Music Group. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
