const _DATA: Record<
  string,
  {
    expireAt: number;
    data: any;
  }
> = {};

export function getCache(name: string) {
  const { expireAt = 0, data } = _DATA[name] ?? {};

  if (expireAt > Date.now()) {
    return data;
  }

  return undefined;
}

export function setCache(name: string, data: any, ttl: number) {
  _DATA[name] = {
    data,
    expireAt: ttl * 1000 + Date.now(),
  };
}
