
import { Link, useLocation } from "react-router";

const links = [
  {
    label: "Home",
    href: "https://apps.shopify.com/lava-favorites-wishlist-app",
    external: true,
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "FAQ",
    href: "/faq",
  },
  {
    label: "Documentation",
    href: "/docs",
  },
];

export default function FooterNav() {
  const location = useLocation();

  const currentPath =
    location.pathname.replace(/\/$/, "") || "/";

  return (
    <footer
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "36px",
        padding: "32px 20px",
        background: "#f1f2f4",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      {links.map((link) =>
        link.external ? (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#1764bd",
              fontSize: "23px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            {link.label}
          </a>
        ) : link.href !== currentPath ? (
          <Link
            key={link.href}
            to={link.href}
            style={{
              color: "#1764bd",
              fontSize: "23px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            {link.label}
          </Link>
        ) : null
      )}
    </footer>
  );
}
