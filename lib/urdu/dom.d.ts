export function toKey(text: string): { key: string; numbers: string[] } | null;
export function translate(text: string, dictionary: Record<string, string>): string | null;
export function keepOrder(text: string): string;
export function textGroups(element: Element): Text[][];
export function startTranslating(dictionary: Record<string, string>): () => void;
