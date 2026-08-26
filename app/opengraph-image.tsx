import { ImageResponse } from "next/og";
import config from "@/config.json";

export const alt = "Hyper Meridian Studio | Website Development, E-Commerce & Custom Software";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px, 80px 80px",
          padding: "70px 80px",
          fontFamily: "sans-serif",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        {/* Top Header: Studio Logo + Brand Title */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          {/* Official Studio Logo SVG */}
          <svg
            width="36"
            height="29"
            viewBox="0 0 745 600"
            fill="none"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M0.329983 0C12.0078 6.25718 28.7768 17.7305 40.6444 25.2275L118.866 74.6855C207.081 130.73 294.89 187.413 382.286 244.73C425.46 216.781 471.052 189.094 514.807 161.755L744.25 19.3457L744.158 577.405C674.349 532.193 604.945 484.849 535.399 439.073C510.381 421.831 483.06 404.429 457.606 387.664C405.175 352.983 352.547 318.603 299.727 284.516L160.554 195.108C134.333 178.329 106.961 160.247 80.4589 144.154L80.4696 384.413C86.917 386.752 91.9302 387.027 98.5136 384.719C114.714 379.043 129.786 369.111 144.589 360.429L204.92 325.36L270.209 370.844C227.966 394.791 186.284 421.231 143.543 443.953C105.749 463.443 51.0215 481.145 16.2665 446.887C-0.562017 430.299 -0.437916 410.479 0.2001 388.699C0.358687 383.28 0.202534 377.616 0.204983 372.203L0.218655 101.164C0.213144 67.6287 -0.117 33.4998 0.329983 0ZM450.767 288.864C480.145 308.212 509.91 328.699 539.355 347.613L623.927 404.729C638.126 414.366 653.427 425.296 667.7 434.505C668.086 409.86 668.068 362.253 667.902 338.851C667.761 319.219 669.457 160.481 667.498 157.478L450.767 288.864Z"
              fill="#0F0F0F"
            />
            <path
              d="M5.14066 511.411L90.886 511.466C91.6789 539.779 90.8088 569.929 91.1725 598.554C88.2996 599.405 66.0295 599.056 62.0176 599.05L5.14372 599.044L5.14066 511.411Z"
              fill="#FF5A26"
            />
          </svg>
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#0F0F0F",
              letterSpacing: "-0.02em",
            }}
          >
            HYPER MERIDIAN
          </span>
        </div>

        {/* Center Single Headline (No Subheading) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: "960px",
          }}
        >
          <h1
            style={{
              fontSize: "76px",
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              margin: 0,
              color: "#0F0F0F",
            }}
          >
            We build <span style={{ color: "#FF5A26" }}>brands</span>, not just websites.
          </h1>
        </div>

        {/* Bottom Clean Footer Bar */}
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "24px",
            // borderTop: "1px solid rgba(0, 0, 0, 0.08)",
            fontSize: "16px",
            fontWeight: 500,
            color: "#555555",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontWeight: 700, color: "#0F0F0F" }}>Shiva Yadav</span>
            <span style={{ color: "#CCCCCC" }}>•</span>
            <span>Founder</span>
          </div>

          <div style={{ fontWeight: 600, color: "#0F0F0F", letterSpacing: "0.02em" }}>
            {config.domain}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
