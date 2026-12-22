export async function fetchCharacters(page: number = 1, query: CharacterListQuery = {}) {
  return fetchRamList("characters", page, query);
}

export async function fetchCharacter<T extends number | number[]>(id: T) {
  return fetchRamItem("character", id);
}
