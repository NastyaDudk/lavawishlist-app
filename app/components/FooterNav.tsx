
import { Link, useLocation } from "react-router";

const links = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "FAQ", href: "/faq" },
  { label: "Documentation", href: "/docs" },
];

export default function FooterNav() {
  const location = useLocation();

  const currentPath =
    location.pathname.replace(/\/$/, "") || "/";

  const goHome = () => {
    const url = new URL(window.location.href);

    url.pathname = url.pathname.replace(
      /\/(privacy-policy|faq|docs)\/?$/,
      ""
    );

    url.search = "";
    url.hash = "";

    window.location.assign(url.toString());
  };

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
      {currentPath !== "/" && (
        <a
          href="./"
          onClick={(event) => {
            event.preventDefault();
            goHome();
          }}
          style={{
            color: "#1764bd",
            fontSize: "23px",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          Home
        </a>
      )}

      {links
        .filter((link) => link.href !== currentPath)
        .map((link) => (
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
        ))}
    </footer>
  );
}
