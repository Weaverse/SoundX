export function tryParseUrl(input: string, base?: string) {
  try {
    return new URL(input, base);
  } catch {
    return null;
  }
}
