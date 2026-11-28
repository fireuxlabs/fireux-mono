/** Resolved Firestore timestamp fields used by persisted audit stamps. */
export type FirebaseTimestamp = {
  seconds: number
  nanoseconds: number
}

export type FireuxStamps = {
  created: {
    at: FirebaseTimestamp
    by?: string
    app_id?: string
  }
  updated: {
    at: FirebaseTimestamp
    by?: string
  }
}
