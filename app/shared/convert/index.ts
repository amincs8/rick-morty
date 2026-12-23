export function normalizeEpisodeName(value: string) {
  const result = { episode: "", season: "" };

  const match = value.match(/(S(\d+))(E(\d+))/);

  if (match) {
    result.season = match[2] ?? "";
    result.episode = match[4] ?? "";
  }

  return result;
}
