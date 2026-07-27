import type { UsageLogItem } from "@code-proxy/api-client/endpoints/usage";
import { downloadBlob } from "../logs/logsHelpers";

/** CSV-escaping helper: handles commas, quotes, newlines, and formula injection. */
function escapeCsvField(value: string | number | null | undefined): string {
  const str = value == null ? "" : String(value);
  const needsFormulaSanitize = /^[=+\-@\t\r]/.test(str);
  if (
    str.includes(",") ||
    str.includes('"') ||
    str.includes("\n") ||
    str.includes("\r") ||
    needsFormulaSanitize
  ) {
    let escaped = str.replace(/"/g, '""');
    if (needsFormulaSanitize) escaped = "'" + escaped;
    return `"${escaped}"`;
  }
  return str;
}

const DEFAULT_HEADERS = [
  "人员名",
  "请求数",
  "输入Token",
  "输出Token",
  "总Token",
  "费用(USD)",
];

/**
 * Generate a CSV blob from usage log items and trigger a browser download.
 * @param items - The usage log items to export
 * @param headers - Optional custom CSV header row. Defaults to DEFAULT_HEADERS.
 */
export function exportSummaryCsv(items: UsageLogItem[], headers?: string[]): void {
  const BOM = "﻿";
  const resolvedHeaders = headers ?? DEFAULT_HEADERS;
  const headerLine = resolvedHeaders.map(escapeCsvField).join(",");

  const rows = items.map((item) =>
    [
      item.api_key_name,
      item.failed ? 0 : 1,
      item.input_tokens,
      item.output_tokens,
      item.total_tokens,
      item.cost,
    ]
      .map(escapeCsvField)
      .join(","),
  );

  const csv = BOM + headerLine + "\n" + rows.join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });

  const now = new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  downloadBlob(blob, `usage-summary-${stamp}.csv`);
}