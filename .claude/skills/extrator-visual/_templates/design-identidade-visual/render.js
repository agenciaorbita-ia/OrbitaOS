// Renderiza cada .slide do HTML em PNG dentro de instagram/
//
//   node render.js                    → usa modelo-carrossel.html
//   node render.js carrossel.html     → usa outro arquivo
//
// Saída em 2160x2700 (deviceScaleFactor 2 sobre o canvas 1080x1350).
// Conferir sempre a PROPORÇÃO 4:5, nunca o valor literal 1080x1350.
//
// Playwright é a única dependência. Dá pra reaproveitar o node_modules
// de outra pasta em vez de instalar por peça:
//   NODE_PATH="../caminho/node_modules" node render.js

const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

(async () => {
  const dir = __dirname;
  const arquivo = process.argv[2] || "modelo-carrossel.html";
  const outDir = path.join(dir, "instagram");

  if (!fs.existsSync(path.join(dir, arquivo))) {
    console.error(`arquivo não encontrado: ${arquivo}`);
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1080, height: 1350 },
    deviceScaleFactor: 2,
  });
  await page.goto("file://" + path.join(dir, arquivo).replace(/\\/g, "/"));

  // espera as fontes do Google carregarem — sem isso o PNG sai em fallback
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);

  // se o HTML tiver preview/painel de edição injetado, desmonta antes do shot
  await page.evaluate(() => {
    document.querySelectorAll("#ig-shell .slide").forEach((s) => {
      s.style.transform = "";
      document.body.appendChild(s);
    });
    ["ig-shell", "ig-preview-style", "ig-preview-script",
     "carousel-editor", "carousel-editor-script"]
      .forEach((id) => document.getElementById(id)?.remove());
  });
  await page.waitForTimeout(200);

  const slides = await page.$$(".slide");
  let i = 0;
  for (const s of slides) {
    i++;
    const f = path.join(outDir, `slide-${String(i).padStart(2, "0")}.png`);
    await s.screenshot({ path: f });
    console.log("ok " + f);
  }

  await browser.close();

  if (i === 0) {
    console.warn("\nnenhum .slide encontrado — confere o arquivo de entrada");
  } else {
    console.log(`\n${i} slide(s) em ${outDir}`);
  }
})();
