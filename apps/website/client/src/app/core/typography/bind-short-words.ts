/**
 * Keeps short words and units with their neighbours when a line wraps: Polish typography does not
 * leave a one-letter word at the end of a line, a number stays with its unit or month, and a range
 * of hours or amounts stays in one piece. Other ranges, such as pages in citations, are left as they
 * are, because people copy them.
 */
export function bindShortWords(text: string): string {
  // Twice, because in "i w domu" the space after "i" is already used by the first match.
  return bindOneLetterWords(bindOneLetterWords(text))
    .replace(
      /(\d)\s+(zł|pkt|dni|osób|stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)/g,
      '$1\u00a0$2',
    )
    .replace(/(\d:\d\d)–(\d)/g, '$1\u2060–\u2060$2')
    .replace(/(\d)–(\d+\u00a0(?:zł|pkt|dni|osób))/g, '$1\u2060–\u2060$2');
}

/** Replaces only breaking spaces, so the second run moves on to the words the first one skipped. */
function bindOneLetterWords(text: string): string {
  return text.replace(/(^|[\s(„])([aiouwz])[^\S\u00a0]+/gi, '$1$2\u00a0');
}
