import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rawPath = path.join(__dirname, '../src/data/raw.md');
const outputPath = path.join(__dirname, '../src/data/content.json');

const HERO_TITLE = 'HERRAMIENTAS DE INTELIGENCIA ARTIFICIAL 2026';
const HERO_SUBTITLE = 'Guía Completa, Detallada y Exhaustiva';

const data = {
  hero: {
    title: HERO_TITLE,
    subtitle: HERO_SUBTITLE,
    metadata: {},
  },
  topTools: [],
  categories: [],
  // Reserved for a future structured glossary view. The glossary content
  // is currently published as a regular category so nothing is lost.
  glossary: [],
};

const content = fs.readFileSync(rawPath, 'utf-8');
const lines = content.split('\n');

// --- Helpers ---------------------------------------------------------------

/** Remove markdown bold markers: `**foo**` -> `foo` */
const stripBold = (s) => s.replace(/\*\*/g, '').trim();

const isH1 = (line) => /^#\s+/.test(line);
const isH2 = (line) => /^##\s+/.test(line);
const isH3 = (line) => /^###\s+/.test(line);

/** Parse a `**Key:** value` meta fragment (used in tool header lines). */
function parseMetaFragment(fragment) {
  const match = fragment.trim().match(/^\*\*(.+?):\*\*\s*(.+)$/);
  if (!match) return null;
  return { key: stripBold(match[1]), value: stripBold(match[2]) };
}

// --- Parser state ----------------------------------------------------------

let mode = 'header'; // 'header' | 'topTools' | 'category'
let currentTool = null;
let currentCategory = null;
let currentBlock = null;

function pushCurrentTool() {
  if (!currentTool) return;
  currentTool.description = currentTool.details.join('\n').trim();
  delete currentTool.details;
  data.topTools.push(currentTool);
  currentTool = null;
}

/** Ensure the current category has a block to receive content lines. */
function ensureBlock() {
  if (!currentCategory) return null;
  if (!currentBlock) {
    currentBlock = { subtitle: '', text: [] };
    currentCategory.content.push(currentBlock);
  }
  return currentBlock;
}

// --- Main loop ---------------------------------------------------------------

for (const rawLine of lines) {
  // Keep original indentation (matters for code blocks), drop \r only.
  const line = rawLine.replace(/\r$/, '');
  const trimmed = line.trim();

  // ## Section headers -------------------------------------------------------
  if (isH2(trimmed)) {
    const title = trimmed.replace(/^##\s+/, '').trim();
    pushCurrentTool();

    // The `## Guía Completa...` line right after the H1 is the document
    // subtitle, not a category.
    if (title === HERO_SUBTITLE) {
      mode = 'header';
      continue;
    }

    if (title.includes('TOP 20 HERRAMIENTAS')) {
      mode = 'topTools';
      continue;
    }

    // Every other H2 (including GLOSARIO) becomes a category so no
    // content is silently dropped.
    mode = 'category';
    currentCategory = { title, content: [] };
    currentBlock = null;
    data.categories.push(currentCategory);
    continue;
  }

  // ### Sub-section / tool headers -------------------------------------------
  if (isH3(trimmed)) {
    // Tool headings look like `### **#1: Manus IA** ⚡ 🚀`: strip the
    // bold markers before testing for the `#N` ranking prefix.
    const title = stripBold(trimmed.replace(/^###\s+/, ''));

    if (mode === 'topTools' && /^#\d+/.test(title)) {
      pushCurrentTool();
      currentTool = { name: title, details: [], tags: [] };
      continue;
    }

    if (mode === 'category' && currentCategory) {
      currentBlock = { subtitle: title, text: [] };
      currentCategory.content.push(currentBlock);
      continue;
    }

    // H3 outside a known mode: fall through and keep it as content.
  }

  // Document header: H1 title + `**Key:** value` metadata lines --------------
  if (mode === 'header') {
    if (isH1(trimmed)) continue; // document title, already in hero.title
    const meta = parseMetaFragment(trimmed);
    if (meta) {
      data.hero.metadata[meta.key] = meta.value;
    }
    continue;
  }

  // Tool body ----------------------------------------------------------------
  if (mode === 'topTools' && currentTool) {
    // Meta lines: `**Tipo:** ... | **Precio:** ...` and `**Rating:** ...`
    if (trimmed.startsWith('**Tipo:**') || trimmed.startsWith('**Rating:**')) {
      for (const fragment of trimmed.split('|')) {
        const meta = parseMetaFragment(fragment);
        if (meta) {
          currentTool.tags.push(`${meta.key}: ${meta.value}`);
        }
      }
      continue;
    }

    // Official link: `**Link:** https://...`
    const linkMatch = trimmed.match(/^\*\*Link:\*\*\s*(\S+)/);
    if (linkMatch) {
      currentTool.url = linkMatch[1];
      continue;
    }

    currentTool.details.push(line);
    continue;
  }

  // Category body -------------------------------------------------------------
  if (mode === 'category' && currentCategory) {
    const block = ensureBlock();
    if (block) {
      block.text.push(line);
    }
  }
}

pushCurrentTool();

fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));

console.log(`Parsed content saved to ${outputPath}`);
console.log(
  `  tools: ${data.topTools.length}, categories: ${data.categories.length}, ` +
    `metadata keys: ${Object.keys(data.hero.metadata).length}`,
);
