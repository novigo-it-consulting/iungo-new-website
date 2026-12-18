import { ImageResponse } from "next/og";

/** Imagem de compartilhamento (WhatsApp, LinkedIn, buscadores): fundo navy da marca e o nome da Suite. */
export const alt = "Iungo Omni Suite: plataforma de IA para vendas omnichannel";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(0deg, #000D3F 0%, #001A7A 45%, #0024AE 100%)",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: "#7ee0b0" }}>Iungo Omni Suite</div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, marginTop: 24, maxWidth: 980 }}>
          Plataforma de IA para vendas omnichannel
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: "rgba(255,255,255,0.8)", maxWidth: 980 }}>
          Três motores proprietários e cinco soluções em uma única plataforma.
        </div>
      </div>
    ),
    size,
  );
}
