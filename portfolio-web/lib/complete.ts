function longestCommonPrefix(values: readonly string[]): string {
  if (values.length === 0) {
    return "";
  }

  let prefix = values[0];
  for (const value of values.slice(1)) {
    while (!value.startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
    }
  }

  return prefix;
}

export function completeInput(
  input: string,
  candidates: readonly string[],
): string {
  const parts = input.split(" ");
  const token = parts[parts.length - 1] ?? "";
  const matches = candidates.filter((candidate) => candidate.startsWith(token));

  if (matches.length === 0) {
    return input;
  }

  const isSingleMatch = matches.length === 1;
  const completion =
    token.length === 0 || isSingleMatch
      ? matches[0]
      : longestCommonPrefix(matches);

  if (completion === token) {
    return input;
  }

  parts[parts.length - 1] = completion;
  const next = parts.join(" ");

  return isSingleMatch || token.length === 0 ? `${next} ` : next;
}
