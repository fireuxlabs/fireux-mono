export function isFirebaseProjectId(projectId: string) {
  return /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)
}

export function isFirestoreDatabaseId(databaseId: string) {
  return /^(\(default\)|[a-z][a-z0-9-]{2,61}[a-z0-9])$/.test(databaseId)
}

export function loopbackPort(host: string | undefined) {
  const port = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(host ?? '')?.[1])
  return port >= 1 && port <= 65535 ? port : undefined
}
