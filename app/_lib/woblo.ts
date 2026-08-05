import fs from "node:fs";
import path from "node:path";

export type WobloPageId =
  | "hours"
  | "days"
  | "weeks"
  | "months"
  | "years"
  | "horizons"
  | "inbox"
  | "kanban";

export type ExportPageParts = {
  contentHtml: string;
  tailHtml: string;
};

const routeRewrites: Array<[RegExp, string]> = [
  [/href="\/horizons\/hours\/?"/g, 'href="/horizons/hours"'],
  [/href="\/horizons\/days\/?"/g, 'href="/horizons/days"'],
  [/href="\/horizons\/weeks\/?"/g, 'href="/horizons/weeks"'],
  [/href="\/horizons\/months\/?"/g, 'href="/horizons/months"'],
  [/href="\/horizons\/years\/?"/g, 'href="/horizons/years"'],
  [/href="\/horizons\/today\/?"/g, 'href="/horizons"'],
  [/href="\/horizons\/?"/g, 'href="/horizons"'],
  [/href="\/inbox\/?"/g, 'href="/inbox"'],
  [/href="\/boards\/CCpRdW4E\/?"/g, 'href="/boards/kanban"'],
  [/href="\/boards\/aeptRgch\/?"/g, 'href="/boards/kanban"'],
  [/href="\/boards\/BzFwyRk3\/?"/g, 'href="/boards/kanban"'],
];

function tagEnd(source: string, index: number) {
  let quote: string | null = null;

  for (let i = index; i < source.length; i++) {
    const char = source[i];

    if (quote) {
      if (char === quote) quote = null;
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }

    if (char === ">") return i;
  }

  return -1;
}

function matchingDivEnd(source: string, start: number) {
  let index = start;
  let depth = 0;

  while (index < source.length) {
    const open = source.indexOf("<div", index);
    const close = source.indexOf("</div>", index);

    if (open !== -1 && (open < close || close === -1)) {
      depth += 1;
      index = tagEnd(source, open) + 1;
      continue;
    }

    if (close !== -1) {
      depth -= 1;
      index = close + "</div>".length;
      if (depth === 0) return index;
      continue;
    }

    return -1;
  }

  return -1;
}

function cleanHtml(source: string) {
  return routeRewrites.reduce(
    (content, [pattern, replacement]) => content.replace(pattern, replacement),
    source
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/<link[^>]+rel=["']stylesheet["'][^>]*>/gi, "")
      .replace(/<noscript\b[^<]*(?:(?!<\/noscript>)<[^<]*)*<\/noscript>/gi, ""),
  );
}

export function getExportPageParts(pageId: WobloPageId): ExportPageParts {
  const filePath = path.join(process.cwd(), "public", "woblo", pageId, "index.html");
  const html = fs.readFileSync(filePath, "utf8");
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const source = cleanHtml(bodyMatch?.[1] ?? html);
  const appWrapperStart = source.indexOf('<div id="app-wrapper"');
  const navigationStart = source.indexOf('<div class="NavigationContainer"');
  const contentStart = source.indexOf('<div class="NavigationContainer-content"', navigationStart);

  if (appWrapperStart === -1 || navigationStart === -1 || contentStart === -1) {
    return { contentHtml: source, tailHtml: "" };
  }

  const appWrapperEnd = matchingDivEnd(source, appWrapperStart);
  const contentEnd = matchingDivEnd(source, contentStart);
  const navigationEnd = matchingDivEnd(source, navigationStart);

  if (appWrapperEnd === -1 || contentEnd === -1 || navigationEnd === -1) {
    return { contentHtml: source, tailHtml: "" };
  }

  return {
    contentHtml: source.slice(contentStart, contentEnd),
    tailHtml: source.slice(navigationEnd, appWrapperEnd - "</div>".length),
  };
}
