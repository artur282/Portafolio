export interface ParsedCommand {
  name: string;
  args: string[];
  raw: string;
}

export function parseCommand(input: string): ParsedCommand | null {
  const raw = input.trim();

  if (raw.length === 0) {
    return null;
  }

  const [name, ...args] = raw.split(/\s+/);
  return { name: name.toLowerCase(), args, raw };
}

function distance(left: string, right: string): number {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);

  for (let i = 1; i <= left.length; i += 1) {
    let diagonal = previous[0];
    previous[0] = i;

    for (let j = 1; j <= right.length; j += 1) {
      const above = previous[j];
      previous[j] = Math.min(
        previous[j] + 1,
        previous[j - 1] + 1,
        diagonal + (left[i - 1] === right[j - 1] ? 0 : 1),
      );
      diagonal = above;
    }
  }

  return previous[right.length];
}

export function suggest(
  value: string,
  candidates: readonly string[],
): string | undefined {
  const needle = value.trim().toLowerCase();

  if (needle.length === 0) {
    return undefined;
  }

  let best: { candidate: string; score: number } | undefined;

  for (const candidate of candidates) {
    const score = candidate.startsWith(needle) ? 0 : distance(needle, candidate);

    if (!best || score < best.score) {
      best = { candidate, score };
    }
  }

  if (!best) {
    return undefined;
  }

  const limit = Math.max(1, Math.floor(needle.length / 3));
  return best.score <= limit ? best.candidate : undefined;
}
