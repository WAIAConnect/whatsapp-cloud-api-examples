export type Lang = "en" | "es" | "pt" | "it";
export interface MetaErrorExplanation {
  code: string;
  title: string;
  explanation: string;
  action: string;
  retryable: boolean;
  retryAfterSeconds: number | null;
  category: "temporary" | "fixable" | "account" | "permanent";
  responsible: "customer" | "recipient" | "meta" | "connect";
  scope: "signup" | "sending" | "health";
  /** false = not on Meta's official pages (observed by WAIA Connect) */
  official: boolean;
  url: string;
  sourceUrls: string[];
  verifiedOn: string;
  /** "oficial" = on Meta's official pages; "observado" = not on them, observed by WAIA Connect (same as `official`). */
  origen: "oficial" | "observado";
}
export function explainMetaError(code: string | number, lang?: Lang): MetaErrorExplanation | null;
export function retryDecision(code: string | number): { retry: boolean; afterSeconds: number | null; reason: string };
export function normalizeCode(code: unknown): string | null;
export function load(file?: string): unknown;
export const LANGS: readonly Lang[];
