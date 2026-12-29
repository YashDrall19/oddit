import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { brand } from "@/data/branding";
export const dynamic = "force-static";
export async function GET() {
  const [font, mark, form] = await Promise.all([
    readFile("app/fonts/Sora.ttf"),
    sharp("public" + brand.logo)
      .resize(130)
      .png()
      .toBuffer(),
    sharp("public/art/form-0.webp").resize(640).png().toBuffer(),
  ]);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundColor: "#090b14",
        color: "#f4f5fa",
        backgroundImage:
          "radial-gradient(ellipse 530px 520px at 78% 50%, #302571, #090b14)",
        fontFamily: "Sora",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 52,
          left: 66,
          alignItems: "center",
          letterSpacing: "-.075em",
          fontSize: 40,
        }}
      >
        <img
          width={52}
          height={41}
          alt=""
          src={"data:image/png;base64," + mark.toString("base64")}
        />
        <span style={{ paddingLeft: 9 }}>{brand.name.toLowerCase()}</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 73,
          letterSpacing: "-.07em",
          lineHeight: 1.07,
          marginLeft: 65,
        }}
      >
        <span>We build digital</span>
        <span>experiences that</span>
        <span
          style={{
            backgroundImage: "linear-gradient(100deg,#b397ff,#887aff,#56cfff)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          move the world.
        </span>
      </div>
      <span
        style={{
          display: "flex",
          position: "absolute",
          bottom: 61,
          left: 69,
          fontSize: 17,
          color: "#c8c9e5",
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        {brand.descriptor}
      </span>
      <img
        width={554}
        height={554}
        style={{ position: "absolute", right: 20, top: 38 }}
        alt=""
        src={"data:image/png;base64," + form.toString("base64")}
      />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Sora", data: font, weight: 600 }],
    },
  );
}
