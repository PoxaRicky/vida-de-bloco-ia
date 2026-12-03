const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

async function main() {
  const rigCode = fs.readFileSync(path.resolve("assets/characters/cartoon_rig.js"), "utf-8");
  const envCode = fs.readFileSync(path.resolve("assets/scenes/environments.js"), "utf-8");

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  await page.setContent(
    `<!DOCTYPE html><html><head><meta charset="utf-8"/>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&display=swap" rel="stylesheet">
    <style>body{margin:0;overflow:hidden}</style></head><body>
    <canvas id="c" width="1280" height="720"></canvas>
    <script>${rigCode}</script><script>${envCode}</script>
    <script>
      function stroked(ctx, text, x, y, size, fill, sw = 13, maxW = null) {
        ctx.save();
        let sz = size;
        ctx.font = "900 " + sz + "px 'Fredoka', 'Arial Black', sans-serif";
        if (maxW) {
          const w = ctx.measureText(text).width;
          if (w > maxW) {
            sz = Math.max(24, Math.floor(sz * (maxW / w)));
            ctx.font = "900 " + sz + "px 'Fredoka', 'Arial Black', sans-serif";
          }
        }
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";
        ctx.fillStyle = "rgba(0,0,0,0.52)";
        ctx.fillText(text, x + 4, y + 6);
        ctx.lineWidth = sw;
        ctx.strokeStyle = "#0E0B16";
        ctx.strokeText(text, x, y);
        ctx.fillStyle = fill;
        ctx.fillText(text, x, y);
        ctx.restore();
      }

      function sunburst(ctx, cx, cy, c1, c2) {
        ctx.fillStyle = c2;
        ctx.fillRect(0, 0, 1280, 720);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = c1;
        for (let i = 0; i < 18; i++) {
          const a1 = (i * Math.PI * 2) / 18;
          const a2 = a1 + Math.PI / 18;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a1) * 1600, Math.sin(a1) * 1600);
          ctx.lineTo(Math.cos(a2) * 1600, Math.sin(a2) * 1600);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      window.renderThumb = (kind) => {
        const c = document.getElementById("c");
        const ctx = c.getContext("2d");
        ctx.clearRect(0, 0, 1280, 720);

        const CX = 640;
        const MAX_TEXT_W = 520;

        if (kind === "robux") {
          sunburst(ctx, CX, 410, "#22C55E", "#14532D");
          VB.drawSpeedLines(ctx, 1280, 720, 0.4, { color: "#FEF08A", alpha: 0.42, innerRatio: 0.4 });
          VB.isoCube(ctx, 185, 220, 112, "#86EFAC", "#22C55E", "#15803D", 5);
          VB.isoCube(ctx, 1095, 505, 112, "#FFE566", "#FFD426", "#D97706", 5);
          VB.drawBoy(ctx, {
            x: CX,
            y: 668,
            scale: 1.32,
            expr: "star_eyes",
            pose: "closeup",
            accessories: { crown: true, item_in_hand: "money" },
            t: 0.45,
          });
          stroked(ctx, "ROBUX", CX, 78, 70, "#FFFFFF", 14, MAX_TEXT_W);
          stroked(ctx, "INFINITO!", CX, 152, 88, "#FFD426", 17, MAX_TEXT_W);
          stroked(ctx, "NA VIDA REAL?!", CX, 220, 48, "#86EFAC", 13, MAX_TEXT_W);
        } else if (kind === "escola") {
          sunburst(ctx, CX, 410, "#EF4444", "#7F1D1D");
          VB.drawGodRays(ctx, 1280, 720, 0.4, { color: "255, 220, 100", intensity: 0.32 });
          VB.drawSpeedLines(ctx, 1280, 720, 0.4, { color: "#FFFFFF", alpha: 0.38, innerRatio: 0.42 });
          VB.isoCube(ctx, 185, 220, 110, "#FCA5A5", "#EF4444", "#991B1B", 5);
          VB.isoCube(ctx, 1095, 505, 110, "#FFE566", "#FFD426", "#D97706", 5);
          VB.drawBoy(ctx, {
            x: CX - 135,
            y: 600,
            scale: 1.08,
            expr: "star_eyes",
            accessories: { backpack: "#2563EB" },
            t: 0.4,
          });
          VB.drawMom(ctx, {
            x: CX + 135,
            y: 595,
            scale: 1.08,
            expr: "sweat_rage",
            accessories: { apron: true, item_in_hand: "chinelo" },
            t: 0.4,
          });
          stroked(ctx, "ESCOLA", CX, 88, 70, "#FFFFFF", 14, MAX_TEXT_W);
          stroked(ctx, "DELETADA!", CX, 166, 88, "#FFD426", 17, MAX_TEXT_W);
          stroked(ctx, "AULA COM A MÃE?!", CX, 240, 48, "#5CE65C", 13, MAX_TEXT_W);
        } else if (kind === "tempo") {
          sunburst(ctx, CX, 410, "#0284C7", "#0F172A");
          VB.drawSpeedLines(ctx, 1280, 720, 0.4, { color: "#BAE6FD", alpha: 0.4, innerRatio: 0.4 });
          VB.isoCube(ctx, 185, 220, 110, "#7DD3FC", "#0284C7", "#0369A1", 5);
          VB.isoCube(ctx, 1095, 505, 110, "#FCA5A5", "#EF4444", "#991B1B", 5);
          VB.drawBoy(ctx, {
            x: CX - 40,
            y: 620,
            scale: 1.44,
            expr: "lag_freeze",
            pose: "closeup",
            t: 0.4,
          });
          VB.drawLoadingSpinner(ctx, CX + 220, 440, 52, 0.4, "#38BDF8");
          stroked(ctx, "TEMPO", CX, 88, 68, "#FFFFFF", 14, MAX_TEXT_W);
          stroked(ctx, "CONGELADO!", CX, 166, 84, "#FFD426", 17, MAX_TEXT_W);
          stroked(ctx, "PING 9999ms!!", CX, 240, 52, "#38BDF8", 13, MAX_TEXT_W);
        }

        VB.celBox(ctx, CX - 92, 10, 184, 32, 16, "rgba(18,16,34,0.88)", 3, 0);
        stroked(ctx, "VIDA DE BLOCO", CX, 27, 19, "#FFD426", 4);

        return c.toDataURL("image/jpeg", 0.93).split(",")[1];
      };
    </script></body></html>`,
    { waitUntil: "networkidle" }
  );

  await page.evaluate(() => document.fonts.ready);

  for (const [slug, kind] of [
    ["pro_01_robux_infinito", "robux"],
    ["pro_02_escola_deletada", "escola"],
    ["pro_03_tempo_congelado", "tempo"],
  ]) {
    const b64 = await page.evaluate((k) => window.renderThumb(k), kind);
    fs.writeFileSync(path.resolve(`output/${slug}_thumb_16x9.jpg`), Buffer.from(b64, "base64"));
    console.log("Gerada:", `output/${slug}_thumb_16x9.jpg`);
  }

  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
