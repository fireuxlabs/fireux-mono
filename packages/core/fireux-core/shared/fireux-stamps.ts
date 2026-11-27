/** Firestore timestamp fields shared by SDK values and plain projections. */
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
