import { getCache, setCache } from "~/shared/cache";
import { objectToSortedString } from "~/shared/object";

import type { Character, CharacterListQuery, CharacterListResponse } from "../types";

export async function fetchCharacters(
  page: number = 1,
  query: CharacterListQuery = {},
): Promise<CharacterListResponse> {
  const key = `characters-${page}-${objectToSortedString(query)}`;
  const data = getCache(key);

  if (data) {
    return Promise.resolve(data);
  }

  return new Promise((resolve, reject) => {
    const client = useRAMClient();
    client<CharacterListResponse>("/character", {
      query: {
        ...query,
        page: page > 1 ? page : undefined,
      },
    })
      .then((res) => {
        setCache(key, res, 900);
        resolve(res);
      })
      .catch((error) => {
        if (error?.response?.status === 404) {
          resolve({ info: { count: 0, next: "", pages: 0, prev: "" }, results: [] });
        } else {
          reject(error);
        }
      });
  });
}

export async function fetchCharacter<T extends number | number[]>(
  id: T,
): Promise<T extends number ? Character : Character[]> {
  const sId = Array.isArray(id) ? id.join(",") : String(id);
  const key = `character-${sId}`;
  const data = getCache(key);

  if (data) {
    return Promise.resolve(data);
  }

  return new Promise((resolve, reject) => {
    const client = useRAMClient();

    client<T extends number ? Character : Character[]>(`/character/${sId}`)
      .then((res) => {
        setCache(key, res, 900);
        resolve(res);
      })
      .catch(reject);
  });
}
