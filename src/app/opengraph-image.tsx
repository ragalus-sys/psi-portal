import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "PSI PORTAL - Platforma hodowlana dla psów rasowych";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #ffe83a 0%, #f5c800 50%, #e8b800 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 80px",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11.25 16.25h1.5L12 17z" />
            <path d="M16 14v.5" />
            <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309" />
            <path d="M8 14v.5" />
            <path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
          </svg>
          <span style={{ fontSize: "48px", fontWeight: 900, color: "#1a1a2e", letterSpacing: "-0.02em" }}>
            PSI PORTAL
          </span>
        </div>
        <h1
          style={{
            fontSize: "56px",
            fontWeight: 900,
            color: "#1a1a2e",
            textAlign: "center",
            lineHeight: 1.1,
            maxWidth: "800px",
            margin: 0,
          }}
        >
          Platforma hodowlana<br />dla psów rasowych
        </h1>
        <p
          style={{
            fontSize: "24px",
            color: "#4a3f00",
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          Profile psów · Ogłoszenia · AI Matching · Hodowle
        </p>
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            display: "flex",
            gap: "12px",
          }}
        >
          {["#7c3aed", "#7c3aed", "#7c3aed"].map((color, i) => (
            <div
              key={i}
              style={{
                width: "100px",
                height: "4px",
                borderRadius: "2px",
                background: color,
                opacity: 0.6,
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
