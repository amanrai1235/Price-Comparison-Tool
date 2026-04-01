import { useState } from "react";

const PLATFORMS = [
  { name: "Amazon", color: "#FF9900", bg: "#FFF8EE", emoji: "🛒", domain: "amazon.in" },
  { name: "Flipkart", color: "#2874F0", bg: "#EEF3FF", emoji: "📦", domain: "flipkart.com" },
  { name: "Meesho", color: "#9B2D8E", bg: "#F9EEF8", emoji: "🛍️", domain: "meesho.com" },
  { name: "Myntra", color: "#FF3E6C", bg: "#FFF0F4", emoji: "👗", domain: "myntra.com" },
  { name: "Snapdeal", color: "#E40046", bg: "#FFF0F3", emoji: "⚡", domain: "snapdeal.com" },
  { name: "Croma", color: "#00A850", bg: "#EEFFF5", emoji: "💻", domain: "croma.com" },
  { name: "Reliance Digital", color: "#0055A5", bg: "#EEF4FF", emoji: "📱", domain: "reliancedigital.in" },
  { name: "Tata CLiQ", color: "#0073CF", bg: "#EEF6FF", emoji: "🏷️", domain: "tatacliq.com" },
];

function Spinner() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "40px 0" }}>
      <div style={{
        width: 48, height: 48, borderRadius: "50%",
        border: "4px solid #E8E0FF",
        borderTop: "4px solid #6C3FE8",
        animation: "spin 0.9s linear infinite"
      }} />
      <p style={{ color: "#6C3FE8", fontFamily: "'Syne', sans-serif", fontSize: 15, letterSpacing: 1 }}>
        Scanning platforms…
      </p>
    </div>
  );
}

function PlatformBar({ platform, price, originalPrice, discount, link, isLowest, isHighest, maxPrice, minPrice }) {
  const range = maxPrice - minPrice || 1;
  const pct = Math.max(18, Math.min(100, ((price - minPrice) / range) * 82 + 18));

  return (
    <div style={{
      background: isLowest ? platform.bg : "#FAFAFA",
      border: isLowest ? `2px solid ${platform.color}` : "2px solid #F0EEF8",
      borderRadius: 16,
      padding: "18px 22px",
      marginBottom: 12,
      position: "relative",
      transition: "transform 0.2s",
      cursor: link ? "pointer" : "default",
      boxShadow: isLowest ? `0 4px 20px ${platform.color}30` : "none",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateX(4px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateX(0)"}
      onClick={() => link && window.open(link, "_blank")}
    >
      {isLowest && (
        <div style={{
          position: "absolute", top: -12, right: 16,
          background: platform.color, color: "#fff",
          fontSize: 11, fontWeight: 700, padding: "3px 10px",
          borderRadius: 20, fontFamily: "'Syne', sans-serif", letterSpacing: 0.5,
        }}>🏆 BEST PRICE</div>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>{platform.emoji}</span>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#1A1033" }}>
            {platform.name}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {originalPrice && originalPrice > price && (
            <span style={{ fontSize: 13, color: "#999", textDecoration: "line-through", fontFamily: "'DM Sans', sans-serif" }}>
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: platform.color }}>
            ₹{price.toLocaleString("en-IN")}
          </span>
          {discount > 0 && (
            <span style={{
              background: "#E8FFE8", color: "#1A7F1A", fontSize: 12,
              fontWeight: 700, padding: "3px 8px", borderRadius: 10,
              fontFamily: "'DM Sans', sans-serif",
            }}>{discount}% off</span>
          )}
        </div>
      </div>

      {/* Bar */}
      <div style={{ marginTop: 12, background: "#EDE8FF", borderRadius: 8, height: 8, overflow: "hidden" }}>
        <div style={{
          width: `${pct}%`, height: "100%",
          background: `linear-gradient(90deg, ${platform.color}80, ${platform.color})`,
          borderRadius: 8,
          transition: "width 1s cubic-bezier(.22,1,.36,1)"
        }} />
      </div>

      {link && (
        <div style={{ marginTop: 8, fontSize: 12, color: platform.color, fontFamily: "'DM Sans', sans-serif" }}>
          View on {platform.domain} →
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleCompare() {
  if (!url.trim()) return;

  setLoading(true);
  setError("");
  setResult(null);

  setTimeout(() => {
    const dummyData = {
      product: {
        name: "iPhone 14 (128GB) Blue",
        brand: "Apple",
        category: "Smartphone",
        description: "Powerful iPhone with A15 Bionic chip and amazing camera performance."
      },
      prices: [
        { platform: "Amazon", price: 57999, originalPrice: 69999, discount: 17, available: true, link: "https://www.amazon.in/s?k=iphone+14" },
        { platform: "Flipkart", price: 56999, originalPrice: 69999, discount: 18, available: true, link: "https://www.flipkart.com/search?q=iphone+14" },
        { platform: "Meesho", price: 55999, originalPrice: 65000, discount: 14, available: true, link: "https://www.meesho.com/search?q=iphone+14" },
        { platform: "Myntra", price: 0, originalPrice: 0, discount: 0, available: false, link: "" },
        { platform: "Snapdeal", price: 57500, originalPrice: 68000, discount: 15, available: true, link: "https://www.snapdeal.com/search?keyword=iphone+14" },
        { platform: "Croma", price: 58999, originalPrice: 69999, discount: 16, available: true, link: "https://www.croma.com/searchB?q=iphone+14" },
        { platform: "Reliance Digital", price: 59999, originalPrice: 69999, discount: 14, available: true, link: "https://www.reliancedigital.in/search?q=iphone+14" },
        { platform: "Tata CLiQ", price: 56950, originalPrice: 67000, discount: 15, available: true, link: "https://www.tatacliq.com/search/?text=iphone+14" }
      ]
    };

    setResult(dummyData);
    setLoading(false);
  }, 1500);
}

  const availablePrices = result?.prices?.filter(p => p.available && p.price > 0) || [];
  const maxPrice = Math.max(...availablePrices.map(p => p.price));
  const minPrice = Math.min(...availablePrices.map(p => p.price));
  const lowestPlatform = availablePrices.find(p => p.price === minPrice);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0D0825 0%, #1A0E40 50%, #0D1A3A 100%)",
      fontFamily: "'DM Sans', sans-serif",
      padding: "0 0 60px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #1A0E40; }
        ::-webkit-scrollbar-thumb { background: #6C3FE8; border-radius: 3px; }
        input::placeholder { color: #9080C0; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, #6C3FE810 0%, transparent 100%)",
        borderBottom: "1px solid #6C3FE820",
        padding: "32px 24px 28px",
        textAlign: "center",
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "#6C3FE820", border: "1px solid #6C3FE840",
          borderRadius: 20, padding: "4px 14px", marginBottom: 16,
        }}>
          <span style={{ fontSize: 12, color: "#B09EE8", fontWeight: 600, letterSpacing: 1.5 }}>
            🇮🇳 INDIA PRICE TRACKER
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 800, color: "#fff", margin: "0 0 8px",
          lineHeight: 1.1,
        }}>
          Compare Prices<br />
          <span style={{
            background: "linear-gradient(90deg, #A78BFA, #60A5FA, #F472B6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Across Every Platform</span>
        </h1>
        <p style={{ color: "#9080C0", fontSize: 16, margin: 0, maxWidth: 480, marginInline: "auto" }}>
          Paste any product link — we'll find the best price in ₹ across 8 major Indian platforms
        </p>
      </div>

      {/* Input */}
      <div style={{ maxWidth: 720, margin: "32px auto 0", padding: "0 20px" }}>
        <div style={{
          background: "#1A0E40",
          border: "2px solid #6C3FE840",
          borderRadius: 20,
          padding: 6,
          display: "flex",
          gap: 8,
          boxShadow: "0 8px 40px #6C3FE820",
        }}>
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleCompare()}
            placeholder="Paste product URL (Amazon, Flipkart, Myntra, Meesho…)"
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "#fff", fontSize: 15, padding: "12px 16px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
          <button
            onClick={handleCompare}
            disabled={loading || !url.trim()}
            style={{
              background: loading ? "#3D2A80" : "linear-gradient(135deg, #6C3FE8, #4F46E5)",
              color: "#fff", border: "none", borderRadius: 14,
              padding: "12px 28px", cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14,
              whiteSpace: "nowrap", transition: "all 0.2s",
              boxShadow: loading ? "none" : "0 4px 20px #6C3FE850",
            }}
          >
            {loading ? "Scanning…" : "🔍 Compare"}
          </button>
        </div>

        {/* Platform chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16, justifyContent: "center" }}>
          {PLATFORMS.map(p => (
            <span key={p.name} style={{
              background: "#1A0E4060", border: "1px solid #6C3FE830",
              color: "#9080C0", fontSize: 12, padding: "4px 12px", borderRadius: 20,
              fontWeight: 500,
            }}>
              {p.emoji} {p.name}
            </span>
          ))}
        </div>
      </div>

      {/* Results */}
      <div style={{ maxWidth: 720, margin: "32px auto 0", padding: "0 20px" }}>
        {loading && <Spinner />}

        {error && (
          <div style={{
            background: "#FF000015", border: "1px solid #FF000040",
            borderRadius: 16, padding: "18px 22px", color: "#FF8080",
            fontFamily: "'DM Sans', sans-serif", textAlign: "center",
          }}>
            ⚠️ {error}
          </div>
        )}

        {result && (
          <div style={{ animation: "fadeUp 0.5s ease" }}>
            {/* Product Card */}
            <div style={{
              background: "linear-gradient(135deg, #1A0E40, #2D1A5E)",
              border: "1px solid #6C3FE840",
              borderRadius: 20, padding: "24px",
              marginBottom: 24,
              boxShadow: "0 8px 40px #6C3FE815",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 14,
                  background: "linear-gradient(135deg, #6C3FE830, #4F46E530)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 36, flexShrink: 0,
                }}>🛍️</div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontSize: 12, color: "#A78BFA", fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>
                    {result.product?.brand?.toUpperCase()} • {result.product?.category?.toUpperCase()}
                  </div>
                  <h2 style={{
                    fontFamily: "'Syne', sans-serif", color: "#fff",
                    fontSize: 20, fontWeight: 700, margin: "0 0 8px", lineHeight: 1.3,
                  }}>{result.product?.name}</h2>
                  <p style={{ color: "#9080C0", fontSize: 14, margin: 0, lineHeight: 1.6 }}>
                    {result.product?.description}
                  </p>
                </div>
              </div>

              {lowestPlatform && (
                <div style={{
                  marginTop: 20,
                  background: "linear-gradient(135deg, #1A7F1A20, #00FF0010)",
                  border: "1px solid #00FF0030",
                  borderRadius: 12, padding: "12px 18px",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  flexWrap: "wrap", gap: 8,
                }}>
                  <span style={{ color: "#4ADE80", fontSize: 14, fontWeight: 600 }}>
                    💰 Best deal on {lowestPlatform.platform}
                  </span>
                  <span style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 800,
                    fontSize: 24, color: "#4ADE80",
                  }}>
                    ₹{minPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              )}
            </div>

            {/* Price List */}
            <h3 style={{
              fontFamily: "'Syne', sans-serif", color: "#B09EE8",
              fontSize: 13, fontWeight: 700, letterSpacing: 2,
              marginBottom: 16, textTransform: "uppercase",
            }}>
              Price Comparison — {availablePrices.length} platforms
            </h3>

            {result.prices
              ?.filter(p => p.available && p.price > 0)
              .sort((a, b) => a.price - b.price)
              .map((p, i) => {
                const meta = PLATFORMS.find(pl => pl.name === p.platform) || PLATFORMS[0];
                return (
                  <PlatformBar
                    key={p.platform}
                    platform={meta}
                    price={p.price}
                    originalPrice={p.originalPrice}
                    discount={p.discount}
                    link={p.link}
                    isLowest={p.price === minPrice}
                    isHighest={p.price === maxPrice}
                    maxPrice={maxPrice}
                    minPrice={minPrice}
                  />
                );
              })}

            {/* Unavailable */}
            {result.prices?.filter(p => !p.available || p.price === 0).length > 0 && (
              <div style={{ marginTop: 16 }}>
                <p style={{ color: "#6050A0", fontSize: 13, marginBottom: 8 }}>Not available on:</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {result.prices.filter(p => !p.available || p.price === 0).map(p => (
                    <span key={p.platform} style={{
                      background: "#1A0E40", border: "1px solid #6C3FE830",
                      color: "#6050A0", fontSize: 12, padding: "4px 12px", borderRadius: 20,
                    }}>
                      {PLATFORMS.find(pl => pl.name === p.platform)?.emoji} {p.platform}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Savings callout */}
            {maxPrice - minPrice > 0 && (
              <div style={{
                marginTop: 24,
                background: "linear-gradient(135deg, #6C3FE815, #4F46E510)",
                border: "1px solid #6C3FE830",
                borderRadius: 16, padding: "16px 22px",
                textAlign: "center",
              }}>
                <span style={{ color: "#B09EE8", fontSize: 14 }}>
                  You could save up to{" "}
                  <strong style={{ color: "#A78BFA", fontSize: 18 }}>
                    ₹{(maxPrice - minPrice).toLocaleString("en-IN")}
                  </strong>
                  {" "}by choosing the best platform!
                </span>
              </div>
            )}

            <p style={{ color: "#4A3880", fontSize: 12, textAlign: "center", marginTop: 20 }}>
              ⚠️ Prices are AI-estimated for comparison. Click platform links for live pricing.
            </p>
          </div>
        )}

        {/* Placeholder state */}
        {!loading && !result && !error && (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🔎</div>
            <p style={{ color: "#4A3880", fontSize: 15 }}>
              Paste a product URL above and hit Compare<br />to see prices across all platforms
            </p>
          </div>
        )}
      </div>
    </div>
  );
}