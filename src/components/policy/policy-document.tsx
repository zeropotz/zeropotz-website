import fs from "node:fs/promises";
import path from "node:path";
import React from "react";
import Link from "next/link";

const POLICY_DIR = path.join(
  process.cwd(),
  "PLANNING",
  "AI-HANDOFF",
  "TASK-public-legal-policies",
  "policies"
);

function renderInline(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const label = linkMatch[1]!;
        const href = linkMatch[2]!;
        if (href.startsWith("https://zeropotz.com/")) {
          const internalPath = href.replace("https://zeropotz.com", "") || "/";
          tokens.push(
            <Link
              key={`k-${key++}`}
              href={internalPath}
              className="font-medium text-indigo-700 underline underline-offset-2 hover:text-indigo-900"
            >
              {label}
            </Link>
          );
        } else {
          tokens.push(
            <a
              key={`k-${key++}`}
              href={href}
              className="font-medium text-indigo-700 underline underline-offset-2 hover:text-indigo-900"
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {label}
            </a>
          );
        }
      } else {
        tokens.push(token);
      }
    } else if (token.startsWith("**")) {
      tokens.push(
        <strong key={`k-${key++}`} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`")) {
      tokens.push(
        <code
          key={`k-${key++}`}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800"
        >
          {token.slice(1, -1)}
        </code>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

export async function PolicyDocument({ filename }: { filename: string }) {
  const filePath = path.join(POLICY_DIR, filename);
  const raw = await fs.readFile(filePath, "utf8");
  const lines = raw.replace(/\r\n/g, "\n").split("\n");

  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i]!;
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("# ")) {
      blocks.push(
        <h1
          key={`b-${blockKey++}`}
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          {renderInline(trimmed.slice(2))}
        </h1>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={`b-${blockKey++}`}
          className="mt-8 border-t border-slate-100 pt-6 text-lg font-semibold text-slate-900 sm:text-xl"
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={`b-${blockKey++}`}
          className="mt-5 text-base font-semibold text-slate-900"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      i += 1;
      continue;
    }

    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1]!)
    ) {
      const headers = parseTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i]!.trim().startsWith("|")) {
        rows.push(parseTableRow(lines[i]!));
        i += 1;
      }

      blocks.push(
        <div
          key={`b-${blockKey++}`}
          className="my-4 overflow-x-auto rounded-xl border border-slate-200"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-900">
              <tr>
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    scope="col"
                    className="border-b border-slate-200 px-3.5 py-2.5 font-semibold"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-top">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 leading-relaxed">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (trimmed.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i]!.trim().startsWith("- ")) {
        items.push(lines[i]!.trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul
          key={`b-${blockKey++}`}
          className="my-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i]!.trim())) {
        items.push(lines[i]!.trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol
          key={`b-${blockKey++}`}
          className="my-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i]!.trim() !== "" &&
      !lines[i]!.trim().startsWith("#") &&
      !lines[i]!.trim().startsWith("|") &&
      !lines[i]!.trim().startsWith("- ") &&
      !/^\d+\.\s+/.test(lines[i]!.trim())
    ) {
      paraLines.push(lines[i]!.trim());
      i += 1;
    }

    blocks.push(
      <p key={`b-${blockKey++}`} className="my-3 text-sm leading-relaxed text-slate-700">
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        {blocks}
      </article>
    </div>
  );
}
