import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ICON_DIR = path.resolve(ROOT, 'src/Icon');
const SVG_DIR = path.resolve(ICON_DIR, 'shopify-svg');

async function main() {
  console.log('1. Téléchargement du bundle Polaris 2.0 depuis le CDN Shopify...');
  const res = await fetch('https://cdn.shopify.com/shopifycloud/polaris-2.0-rc.js');
  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
  const bundle = await res.text();

  const matchQo = bundle.match(/Qo=\[(.*?)\]/);
  const matchEo = bundle.match(/eo=\[(.*?)\]/);
  const matchZo = bundle.match(/Zo=\[(.*?)\]/);

  if (!matchQo || !matchEo || !matchZo) {
    throw new Error('Impossible d extraire les listes d icones de Polaris 2.0');
  }

  const qo = eval('[' + matchQo[1] + ']');
  const eo = eval('[' + matchEo[1] + ']');
  const zo = eval('[' + matchZo[1] + ']');

  console.log(`Détecté: ${eo.length} base (eo), ${zo.length} internes (Zo), ${qo.length} nouveau redesign (Qo)`);

  // Construction de la map avec priorité au nouveau redesign (Qo > Zo > eo)
  const iconMap = {};
  const isRedesign = new Set();

  for (const item of eo) {
    const [name, hash] = item.split(' ');
    iconMap[name] = `https://cdn.shopify.com/shopifycloud/admin-ui-foundations/icons/${hash}.svg`;
  }
  for (const item of zo) {
    const [name, hash] = item.split(' ');
    iconMap[name] = `https://cdn.shopify.com/shopifycloud/admin-ui-foundations/internal-only/${hash}.svg`;
  }
  for (const item of qo) {
    const [name, hash] = item.split(' ');
    iconMap[name] = `https://cdn.shopify.com/shopifycloud/admin-ui-foundations/experimental/${hash}.svg`;
    isRedesign.add(name);
  }

  const total = Object.keys(iconMap).length;
  console.log(`2. Téléchargement et parsing de ${total} icônes Shopify...`);

  await fs.mkdir(SVG_DIR, { recursive: true });

  const iconsData = {};
  const entries = Object.entries(iconMap);
  const batchSize = 30;

  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async ([name, url]) => {
        try {
          const r = await fetch(url);
          if (!r.ok) {
            console.warn(`Erreur ${r.status} pour ${name} (${url})`);
            return;
          }
          const svgText = await r.text();
          await fs.writeFile(path.join(SVG_DIR, `${name}.svg`), svgText, 'utf8');

          const vbMatch = svgText.match(/viewBox=["']([^"']+)["']/i);
          const viewBox = vbMatch ? vbMatch[1] : '0 0 16 16';

          // Extraction du contenu interne du premier SVG (paths, circles, etc.) :
          // certains fichiers enchaînent une 2e version en grille 12, à ignorer.
          const innerContent = (svgText.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i)?.[1] ?? '')
            .replace(/fill=["']#(?:4a4a4a|000000|000|1a1a1a|5c5f62)["']/gi, 'fill="currentColor"')
            .trim();

          iconsData[name] = {
            viewBox,
            inner: innerContent,
            isNewRedesign: isRedesign.has(name),
          };
        } catch (err) {
          console.error(`Echec pour ${name}:`, err.message);
        }
      })
    );
  }

  console.log(`3. Sauvegarde dans ${path.join(ICON_DIR, 'shopify-redesign-icons.json')}`);
  await fs.writeFile(
    path.join(ICON_DIR, 'shopify-redesign-icons.json'),
    JSON.stringify(iconsData),
    'utf8'
  );

  console.log('Synchronisation terminée avec succès !');
}

main().catch((err) => {
  console.error('Erreur fatale:', err);
  process.exit(1);
});

