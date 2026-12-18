
import FooterNav from "../components/FooterNav";

export default function Tutorial() {
  const card: React.CSSProperties = {
    background: "#fff",
    borderRadius: "22px",
    padding: "34px",
    marginBottom: "24px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
    border: "1px solid #f4e2db",
  };

  const title: React.CSSProperties = {
    fontSize: "clamp(42px,7vw,72px)",
    fontWeight: 800,
    margin: 0,
    lineHeight: "1.1",
  };

  const text: React.CSSProperties = {
    fontSize: "clamp(18px,2.2vw,24px)",
    lineHeight: "1.8",
    color: "#555",
  };

  const section: React.CSSProperties = {
    fontSize: "clamp(28px,4vw,40px)",
    fontWeight: 700,
    marginBottom: "16px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#fff8f5 0%,#fff1eb 45%,#ffffff 100%)",
        padding: "70px 24px",
        fontFamily: "Inter, Arial, sans-serif",
        color: "#111",
      }}
    >
      <div style={{ maxWidth: "980px", margin: "0 auto" }}>
        <div
          style={{
            textAlign: "center",
            padding: "50px 30px",
            borderRadius: "28px",
            marginBottom: "34px",
            background:
              "linear-gradient(135deg,#ff6a00 0%,#ff3b5c 50%,#ff8a00 100%)",
            color: "#fff",
            boxShadow: "0 20px 50px rgba(255,90,40,.25)",
          }}
        >
          <div style={{ fontSize: "56px" }}>🎬</div>

          <h1 style={title}>Lava Favorites Tutorial</h1>

          <p style={{ ...text, color: "#fff", marginTop: "18px" }}>
            Set up your wishlist in less than 60 seconds.
          </p>
        </div>

        <div style={card}>
          <h2 style={section}>Setup in under 1 minute</h2>

          <div
            style={{
              overflow: "hidden",
              borderRadius: "18px",
              background: "#f6f6f7",
            }}
          >
            <img
              src="/images/setup.gif"
              alt="Lava Favorites setup tutorial"
              style={{
                width: "100%",
                display: "block",
              }}
            />
          </div>

          <p style={text}>
            Theme Editor → App Embeds → Enable Lava Favorites → Save
          </p>
        </div>

        <div style={card}>
          <h2 style={section}>Quick Setup</h2>

          <ol style={{ ...text, paddingLeft: "28px" }}>
            <li>Open Shopify Theme Customize.</li>
            <li>Enable Lava Favorites App Embed.</li>
            <li>Save changes.</li>
            <li>Customers can now save their favorite products ❤️</li>
          </ol>

          <div
            style={{
              padding: "16px",
              borderRadius: "14px",
              background:
                "linear-gradient(135deg,rgba(255,81,47,.08),rgba(221,36,118,.08))",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            ⚡ Average setup time: less than 60 seconds
          </div>
        </div>
      </div>

      <FooterNav />
    </div>
  );
}
