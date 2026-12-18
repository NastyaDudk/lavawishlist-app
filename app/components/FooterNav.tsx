
import { Link } from "react-router-dom";

export default function FooterNav() {
  const goHome = () => {
    window.open(
      "https://apps.shopify.com/lava-favorites-wishlist-app/install",
      "_blank",
      "noopener,noreferrer"
    );
  };

  const linkStyle: React.CSSProperties = {
    color: "#1764bd",
    fontSize: "23px",
    fontWeight: 500,
    textDecoration: "none",
    fontFamily: "Inter, Arial, sans-serif",
    cursor: "pointer",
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
        backgroundColor: "#f1f2f4",
      }}
    >
      <a
        href="https://apps.shopify.com/lava-favorites-wishlist-app/install"
        onClick={(event) => {
          event.preventDefault();
          goHome();
        }}
        style={linkStyle}
      >
        Home
      </a>

      <Link to="/privacy-policy" style={linkStyle}>
        Privacy Policy
      </Link>

      <Link to="/faq" style={linkStyle}>
        FAQ
      </Link>

      <Link to="/docs" style={linkStyle}>
        Documentation
      </Link>
    </footer>
  );
}
