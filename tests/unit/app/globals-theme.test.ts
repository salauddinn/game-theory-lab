import { readFileSync } from "node:fs";
import path from "node:path";

function getBlock(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);

  if (start === -1) {
    return "";
  }

  const end = css.indexOf("}", start);
  return css.slice(start, end + 1);
}

describe("theme tokens", () => {
  const css = readFileSync(
    path.resolve(process.cwd(), "src/app/globals.css"),
    "utf8",
  );

  it("keeps the approved dark theme tokens unchanged", () => {
    const rootBlock = getBlock(css, ":root");

    expect(rootBlock).toContain("--bg: #0f172a;");
    expect(rootBlock).toContain("--secondary: #a78bfa;");
    expect(rootBlock).toContain("--secondary-bold: #8b5cf6;");
    expect(rootBlock).toContain("--glass: rgba(255, 255, 255, 0.05);");
  });

  it("uses the Coastal Mist light-mode palette", () => {
    const lightBlock = getBlock(css, ".light");

    expect(lightBlock).toContain("--bg: #edf6f7;");
    expect(lightBlock).toContain("--card: #fbfeff;");
    expect(lightBlock).toContain("--primary: #1d7fd8;");
    expect(lightBlock).toContain("--primary-bold: #1666b0;");
    expect(lightBlock).toContain("--secondary: #1fa6a4;");
    expect(lightBlock).toContain("--secondary-bold: #178885;");
    expect(lightBlock).toContain("--tertiary: #4aa8bf;");
    expect(lightBlock).toContain("--cooperate: #1d7fd8;");
    expect(lightBlock).toContain("--cooperate-end: #1666b0;");
    expect(lightBlock).toContain("--defect: #ea580c;");
    expect(lightBlock).toContain("--defect-end: #c2410c;");
    expect(lightBlock).toContain("--text: #10253a;");
    expect(lightBlock).toContain("--text-muted: #4e677b;");
    expect(lightBlock).toContain("--border: #cfe0e6;");
    expect(lightBlock).toContain("--glass: rgba(255, 255, 255, 0.78);");
    expect(lightBlock).toContain("--glass-border: rgba(73, 115, 140, 0.16);");
  });
});
