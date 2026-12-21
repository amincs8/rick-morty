import type { Character, CharacterListResponse } from "../types";

export function fetchCharacters(page: number = 1) {
  const client = useRAMClient();

  return client<CharacterListResponse>("/character", {
    query: {
      page: page > 1 ? page : undefined,
    },
  });
}

export function fetchCharacter<T extends number | number[]>(id: T) {
  const client = useRAMClient();
  let sId = "";

  if (typeof id === "number") {
    sId = id.toString();
  } else if (Array.isArray(id)) {
    sId = id.join(",");
  }

  return client<T extends number ? Character : Character[]>(`/character/${sId}`);
}
