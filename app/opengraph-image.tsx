import { ImageResponse } from "next/og";

export const alt = "Plantguide — know the plant before you plant it";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * The shared social card for every route. Dark paper, one moss rule, no
 * imagery — the guide is text-led, so the card is too. Generated at build
 * time so no host-side image service is needed.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0c110e",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: "#e6a67e",
              display: "flex",
            }}
          />
          <p
            style={{
              fontSize: 24,
              letterSpacing: 6,
              color: "#e6a67e",
              margin: 0,
            }}
          >
            PLANTGUIDE
          </p>
        </div>

        <p
          style={{
            fontSize: 76,
            lineHeight: 1.08,
            color: "#edf1e8",
            maxWidth: 920,
            margin: 0,
          }}
        >
          Know the plant before you plant it.
        </p>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              width: 120,
              height: 4,
              backgroundColor: "#b6d2ab",
              display: "flex",
            }}
          />
          <p
            style={{
              fontSize: 28,
              color: "#b4bfae",
              margin: 0,
            }}
          >
            A field guide to growing food and herbs — no market figures, no
            yield promises.
          </p>
        </div>
      </div>
    ),
    { ...size },
  );
}
