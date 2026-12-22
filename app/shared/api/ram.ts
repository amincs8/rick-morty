interface ListResponse {
  characters: Character;
  episodes: Episode;
  locations: Location;
}

interface ItemResponse {
  character: Character;
  episode: Episode;
  location: Location;
}

const LIST_END_POINTS: Record<keyof ListResponse, string> = {
  characters: "/character",
  episodes: "/episode",
  locations: "/location",
};

const ITEM_END_POINTS: Record<keyof ItemResponse, string> = {
  character: "/character",
  episode: "/episode",
  location: "/location",
};

let _client: ReturnType<typeof $fetch.create> | null = null;

export function ramApiClient() {
  if (_client === null) {
    const config = useRuntimeConfig();
    _client = $fetch.create({
      baseURL: config.public.rickAndMortiApiBase,
    });
  }

  return _client!;
}

export async function fetchRamList<
  Name extends keyof ListResponse,
  Result extends ApiListResponse<ListResponse[Name]>,
>(name: Name, page: number, query: object): Promise<Result> {
  const key = `${name}-${page}-${objectToSortedString(query)}`;
  const data = getCache(key);

  if (data) {
    return Promise.resolve(data);
  }

  return new Promise((resolve, reject) => {
    const client = ramApiClient();
    client<Result>(LIST_END_POINTS[name], {
      query: {
        ...query,
        page: page > 1 ? page : undefined,
      },
    })
      .then((res: Result) => {
        setCache(key, res, 900);
        resolve(res);
      })
      .catch((error) => {
        if (error?.response?.status === 404) {
          resolve({
            info: { count: 0, next: "", pages: 0, prev: "" },
            results: [],
          } as unknown as Result);
        } else {
          reject(error);
        }
      });
  });
}

export async function fetchRamItem<
  Name extends keyof ItemResponse,
  Id extends number | number[],
  Result extends (Id extends number ? ItemResponse[Name] : ItemResponse[Name][]),
>(name: Name, id: Id): Promise<Result> {
  const sId = Array.isArray(id) ? id.join(",") : String(id);
  const key = `${name}-${sId}`;
  const data = getCache(key);

  if (data) {
    return Promise.resolve(data);
  }

  return new Promise((resolve, reject) => {
    const client = ramApiClient();

    client<Result>(`${ITEM_END_POINTS[name]}/${sId}`)
      .then((res) => {
        setCache(key, res, 900);
        resolve(res);
      })
      .catch(reject);
  });
}
