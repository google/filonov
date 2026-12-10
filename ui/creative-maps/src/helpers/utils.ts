export function assertIsError(e: unknown): asserts e is Error {
  if (!(e instanceof Error)) throw new Error('e is not an Error');
}

/**
 * Capitalize string.
 * @param str A string
 * @return
 */
export function capitalize(str: string): string {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

/**
 * Returns the given URL only if it parses with an http(s) scheme.
 * Used to guard untrusted URLs before binding them to href/src attributes.
 */
export function safeMediaUrl(url: string | null | undefined): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return url;
    }
  } catch {
    // not a valid absolute URL
  }
  return '';
}
