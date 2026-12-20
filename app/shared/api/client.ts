// export

let _client: ReturnType<typeof $fetch.create> | null = null;

export function useRAMClient() {
  if (_client === null) {
    const config = useRuntimeConfig();
    _client = $fetch.create({
      baseURL: config.public.rickAndMortiApiBase,
    });
  }

  return _client!;
}
