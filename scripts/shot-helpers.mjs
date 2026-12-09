// Shared by the screenshot scripts of the portfolio (sales-shots.mjs, sales-portal-shots.mjs) and by
// alpwise-book/scripts/portfolio-shots.mjs: they all put their pictures inside laptop/phone mockups, so the same
// rules apply to every one of them.

/** Environment for chromium.launch: LANGUAGE=it makes <input type="date"> read gg/mm/aaaa instead of mm/dd/yyyy. */
export const launchEnv = { ...process.env, LANGUAGE: 'it', LC_ALL: 'it_IT.UTF-8' };

/** Quality and effort of the WebP files: sharp text matters more than a few KB. */
export const WEBP = { quality: 92, smartSubsample: true, effort: 5 };

/**
 * Makes the page ready for a screenshot, in this order: no Next.js dev overlay, fonts and images loaded, no focus and
 * no selection, the mouse away from every control (no hover), and (cut: true) nothing cut in half by the bottom edge (margin: extra px of air wanted under the last row).
 * With a fixed bar at the bottom (phone portal) the "bottom edge" is the top of that bar.
 */
export async function prepare(page, { cut = true, margin = -1 } = {}) {
  await page.addStyleTag({
    content:
      'nextjs-portal,[data-nextjs-toast],[data-nextjs-dev-tools-button]{display:none!important}*{caret-color:transparent!important}',
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((i) => (i.complete ? i.decode?.().catch(() => {}) : new Promise((r) => (i.onload = i.onerror = r)))),
    );
    document.activeElement?.blur?.();
    getSelection()?.removeAllRanges();
  });
  await page.mouse.move(0, 0);
  await page.waitForTimeout(350);
  if (cut) return hideCutRows(page, 150, margin);
}

/** Hides (visibility, so nothing moves) every row, field or line of text that the bottom edge would cut in half. */
export async function hideCutRows(page, maxRow = 150, margin = -1) {
  return page.evaluate(([maxRow, margin]) => {
    const H = innerHeight;
    let lim = H;
    const bars = [];
    for (const e of document.body.querySelectorAll('*')) {
      const cs = getComputedStyle(e);
      if ((cs.position === 'fixed' || cs.position === 'sticky') && cs.display !== 'none') {
        const r = e.getBoundingClientRect();
        if (r.width > 100 && r.height > 10 && r.height < 200 && r.bottom >= H - 2 && r.top > H / 2) {
          lim = Math.min(lim, r.top);
          bars.push(e);
        }
      }
    }
    // Whatever lives in a fixed or sticky block (sidebar, bottom bar) stays where it is: it is not cut, it is anchored.
    const anchored = (e) => {
      for (let n = e; n && n !== document.body; n = n.parentElement) {
        const p = getComputedStyle(n).position;
        if (p === 'fixed' || p === 'sticky') return true;
      }
      return false;
    };
    const inBar = (e) => anchored(e) || bars.some((b) => b === e || b.contains(e) || e.contains(b));
    const shown = (e) => {
      const cs = getComputedStyle(e);
      return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
    };
    const cuts = (r) => r.height > 0 && r.top < lim - 1 && r.bottom > lim - margin;
    let cand = [...document.body.querySelectorAll('*')].filter((e) => {
      if (!shown(e) || inBar(e) || ['SCRIPT', 'STYLE', 'HTML', 'BODY', 'PATH'].includes(e.tagName.toUpperCase())) return false;
      const r = e.getBoundingClientRect();
      return r.width > 8 && r.height > 8 && r.height <= maxRow && cuts(r);
    });
    cand = cand.filter((e) => !cand.some((o) => o !== e && o.contains(e)));
    const hidden = new Set(cand);
    // Lines of text inside a block that is too tall to hide: hide the element that holds the line.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.nodeValue.trim()) continue;
      const el = n.parentElement;
      if (!el || !shown(el) || inBar(el) || [...hidden].some((h) => h.contains(el))) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      if ([...range.getClientRects()].some(cuts)) hidden.add(el);
    }
    // A heading left alone at the bottom (its rows were hidden) goes too.
    for (const h of document.body.querySelectorAll('h2,h3,h4,h5,h6')) {
      if (shown(h) && !inBar(h) && ![...hidden].some((x) => x.contains(h)) && h.getBoundingClientRect().top < lim && h.getBoundingClientRect().bottom > lim - 90) hidden.add(h);
    }
    const names = [];
    for (const e of hidden) {
      e.style.visibility = 'hidden';
      names.push((e.textContent || e.tagName).trim().slice(0, 30));
    }
    return { lim, hidden: names };
  }, [maxRow, margin]);
}

/** Phone numbers of the demo data that look like real Italian mobiles (3xx xxxxxxx) become 333000xxxx. */
export async function fakePhones(page) {
  await page.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      n.nodeValue = n.nodeValue.replace(/\b3\d{2}\s?\d{3}\s?(\d{4})\b/g, '333000$1');
    }
  });
}
