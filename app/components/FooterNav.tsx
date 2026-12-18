
import { Link, useLocation, useNavigate } from "react-router";

const links = [
  { label: "Home", href: "/" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "FAQ", href: "/faq" },
  { label: "Documentation", href: "/docs" },
];

export default function FooterNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath =
    location.pathname.replace(/\/$/, "") || "/";

  const goHome = () => {
    navigate("/", { replace: true });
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
      {links
        .filter((link) => link.href !== currentPath)
        .map((link) =>
          link.href === "/" ? (
            <a
              key={link.href}
              href="/"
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
              {link.label}
            </a>
          ) : (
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
          )
        )}
    </footer>
  );
}
