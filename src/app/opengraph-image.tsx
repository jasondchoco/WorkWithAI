import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(to right, #1d4ed8, #3b82f6)",
          }}
        />

        {/* Label */}
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: "0.2em",
            color: "#1d4ed8",
            textTransform: "uppercase" as const,
            marginBottom: 24,
          }}
        >
          AI Business x Product
        </div>

        {/* Main title */}
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 900,
            color: "#0f172a",
            lineHeight: 1.1,
          }}
        >
          WorkWithAI
        </div>

        {/* Subtitle */}
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#475569",
            marginTop: 20,
          }}
        >
          비개발자가 AI로 사업 구조를 바꾼 실전 기록
        </div>

        {/* Bottom stats */}
        <div
          style={{
            display: "flex",
            gap: 48,
            marginTop: 48,
            paddingTop: 32,
            borderTop: "2px solid #e2e8f0",
          }}
        >
          {[
            { label: "프로젝트", value: "4" },
            { label: "Live 서비스", value: "3" },
            { label: "조회수", value: "14K+" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 36,
                  fontWeight: 700,
                  color: "#0f172a",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 16,
                  color: "#64748b",
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
