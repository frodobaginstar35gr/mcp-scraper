import { chromium } from 'playwright';

export async function scrapePage(url) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(1500);

    const title = await page.title();

    const content = await page.evaluate(() => {
      const contentArea =
        document.querySelector('.main-content, #content, article, main') ||
        document.body;

      let text = `--- SCRAPED: ${document.title} ---\n\n`;

      const elements = contentArea.querySelectorAll('h1, h2, h3, p, li, table');

      elements.forEach(el => {
        const tag = el.tagName.toLowerCase();
        const raw = el.innerText.trim();
        if (!raw) return;

        if (tag === 'h1') {
          text += `\n# ${raw}\n${'='.repeat(raw.length)}\n`;
        } else if (tag === 'h2') {
          text += `\n## ${raw}\n${'='.repeat(raw.length)}\n`;
        } else if (tag === 'h3') {
          text += `\n### ${raw}\n${'-'.repeat(raw.length)}\n`;
        } else if (tag === 'li') {
          text += `* ${raw}\n`;
        } else if (tag === 'table') {
          text += `\n[Table]\n${raw}\n`;
        } else {
          text += `${raw}\n\n`;
        }
      });

      return text;
    });

    return { title, content };
  } finally {
    await browser.close();
  }
}
