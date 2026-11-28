/** Capture a development response's Firebase data source for local inspection. */
export function useDataSourceDiagnostics(key: string) {
  if (!import.meta.dev) return

  const source = useState<string | null>(key, () => null)
  return ({ response }: { response: Response }) => {
    source.value = response.headers.get('X-FireUX-Data-Source')
  }
}
