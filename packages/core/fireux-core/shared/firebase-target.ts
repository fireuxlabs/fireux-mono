export function isFirebaseProjectId(projectId: string) {
  return /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)
}

export function isFirestoreDatabaseId(databaseId: string) {
  return /^(\(default\)|[a-z][a-z0-9-]{2,61}[a-z0-9])$/.test(databaseId)
}
