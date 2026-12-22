interface RamRequest {
  character: {
    itemType: Character;
    listQuery: CharacterListQuery;
  };
  episode: {
    itemType: Episode;
    listQuery: EpisodesListQuery;
  };
  location: {
    itemType: Location;
    listQuery: LocationsListQuery;
  };
}

const END_POINTS: Record<keyof RamRequest, string> = {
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
  Name extends keyof RamRequest,
  Result extends RamApiListResponse<RamRequest[Name]["itemType"]>,
>(name: Name, query: RamRequest[Name]["listQuery"]): Promise<Result> {
  const key = `${name}-${objectToSortedString(query)}`;
  const data = getCache(key);

  if (data) {
    return Promise.resolve(data);
  }

  return new Promise((resolve, reject) => {
    const client = ramApiClient();
    client<Result>(END_POINTS[name], {
      query: query,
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
  Name extends keyof RamRequest,
  Id extends number | number[],
  Result extends (Id extends number
    ? RamRequest[Name]["itemType"]
    : RamRequest[Name]["itemType"][]),
>(name: Name, id: Id): Promise<Result> {
  const sId = Array.isArray(id) ? id.join(",") : String(id);
  const key = `${name}-${sId}`;
  const data = getCache(key);

  if (data) {
    return Promise.resolve(data);
  }

  return new Promise((resolve, reject) => {
    const client = ramApiClient();

    client<Result>(`${END_POINTS[name]}/${sId}`)
      .then((res) => {
        setCache(key, res, 900);
        resolve(res);
      })
      .catch(reject);
  });
}
