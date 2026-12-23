export function episodeNormalize(value: string) {
  const result = { episode: "", season: "" };

  const match = value.match(/(S(\d+))(E(\d+))/);

  if (match) {
    result.season = match[2] ?? "";
    result.episode = match[4] ?? "";
  }

  return result;
  // return value.replace(/S(\d+)/, "Season $1").replace(/E(\d+)/, " . Episode $1");
}
