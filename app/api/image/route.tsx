import { ImageResponse } from "next/og";

import { chanceObj } from "@/utils/functions/chance";
import { type QuoteType, fetchQuote, getQuoteLabel, getRandomQuoteType, isValidQuoteType } from "@/utils/functions/quotes";

export const revalidate = 72000; // 20 hours

function getLuminance(hex: string): number {
  const h = hex.replace("#", "");
  const normalized = h.length === 3 ? h.replace(/(.)/g, "$1$1") : h;
  const match = normalized.match(/.{2}/g);
  if (!match) return 0;
  const [r, g, b] = match.map((x) => parseInt(x, 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function isDarkBackground(background: string): boolean {
  const hexMatch = background.match(/#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})/);
  const sampleHex = hexMatch ? (hexMatch[1].length === 3 ? hexMatch[1].replace(/(.)/g, "$1$1") : hexMatch[1]) : "#1a1a2e";
  return getLuminance(`#${sampleHex}`) < 0.5;
}

const LIGHT_ACCENTS = ["#e8d5b7", "#f0e6d2", "#d4af37", "#c9b896", "#f5f0e6"];
const DARK_ACCENTS = ["#1a1a2e", "#2c1810", "#16213e", "#1b2838", "#0d0221"];

const GRADIENTS = [
  "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  "linear-gradient(135deg, #2d1b4e 0%, #1a0a2e 50%, #0d0221 100%)",
  "linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%)",
  "linear-gradient(135deg, #1b2838 0%, #2c3e50 50%, #34495e 100%)",
  "linear-gradient(135deg, #2c1810 0%, #4a2c2a 50%, #1a0f0a 100%)",
];

const FONT_400 = "https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5.0.8/files/cormorant-garamond-latin-400-normal.woff";
const FONT_500 = "https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5.0.8/files/cormorant-garamond-latin-500-normal.woff";

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url);
    const bgParam = searchParams.get("bg")?.trim();
    const typeParam: string = (searchParams.get("type") ?? "").trim().toLowerCase();
    const quoteType: QuoteType = isValidQuoteType(typeParam) ? typeParam : getRandomQuoteType();

    const [text, font400, font500] = await Promise.all([
      fetchQuote(quoteType),
      fetch(FONT_400).then((r) => r.arrayBuffer()),
      fetch(FONT_500).then((r) => r.arrayBuffer()),
    ]);

    const hexMatch = bgParam?.match(/^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/);
    const background = hexMatch ? `#${hexMatch[1].length === 3 ? hexMatch[1].replace(/(.)/g, "$1$1") : hexMatch[1]}` : chanceObj.pickone(GRADIENTS);
    const isDark = isDarkBackground(background);
    const accentColor = chanceObj.pickone(isDark ? LIGHT_ACCENTS : DARK_ACCENTS);
    const fontWeight = isDark ? 400 : 500;
    const letterSpacing = isDark ? "0.03em" : "0.015em";

    const vignette = isDark
      ? "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.3) 100%)"
      : "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.06) 100%)";

    const labelText = getQuoteLabel(quoteType);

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
            background,
            padding: 140,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              opacity: 0.06,
            }}
          >
            <div style={{ position: "absolute", top: 100, left: 80, display: "flex" }}>
              <svg width={120} height={120} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth={1}>
                <path d="M3 21c3 0 7-4 7-10V5H3v6h4zm14 0c3 0 7-4 7-10V5h-7v6h4z" />
              </svg>
            </div>
            <div style={{ position: "absolute", top: 400, right: 100, display: "flex" }}>
              <svg width={80} height={80} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth={1}>
                <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
              </svg>
            </div>
            <div style={{ position: "absolute", bottom: 400, left: 120, display: "flex" }}>
              <svg width={100} height={100} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth={1}>
                <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
              </svg>
            </div>
            <div style={{ position: "absolute", bottom: 200, right: 80, display: "flex" }}>
              <svg width={90} height={90} viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth={1}>
                <path d="M3 21c3 0 7-4 7-10V5H3v6h4zm14 0c3 0 7-4 7-10V5h-7v6h4z" />
              </svg>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: vignette,
            }}
          />
          <div style={{ flex: 1 }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              maxWidth: 1000,
              position: "relative",
            }}
          >
            <div
              style={{
                fontSize: 28,
                color: `${accentColor}99`,
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontWeight: 400,
                letterSpacing: "0.3em",
                marginBottom: 40,
                textTransform: "uppercase",
              }}
            >
              {labelText}
            </div>
            <div
              style={{
                fontSize: 82,
                color: accentColor,
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontWeight,
                lineHeight: 1.35,
                textAlign: "center",
                textShadow: isDark ? "0 4px 60px rgba(0,0,0,0.4)" : "0 2px 30px rgba(0,0,0,0.08)",
                letterSpacing,
              }}
            >
              {`"${text}"`}
            </div>
            <div
              style={{
                marginTop: 80,
                width: 120,
                height: 1,
                background: `linear-gradient(90deg, transparent, ${accentColor}60, transparent)`,
              }}
            />
          </div>
          <div style={{ flex: 1 }} />
          <div
            style={{
              fontSize: 48,
              color: `${accentColor}99`,
              fontFamily: "Cormorant Garamond, Georgia, serif",
              letterSpacing: "0.15em",
              marginBottom: 100,
            }}
          >
            fari.sh
          </div>
        </div>
      ),
      {
        width: 1284,
        height: 2778,
        fonts: [
          { name: "Cormorant Garamond", data: font400, weight: 400, style: "normal" },
          { name: "Cormorant Garamond", data: font500, weight: 500, style: "normal" },
        ],
      }
    );
  } catch (e: unknown) {
    console.error("Image generation failed:", e);
    return new Response("Failed to generate image", { status: 500 });
  }
}
