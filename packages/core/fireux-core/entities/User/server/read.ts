import type { Firestore } from 'firebase-admin/firestore'

export async function readUserDetail(db: Firestore, uid: string) {
  const snapshot = await db.collection('users').doc(uid).get()
  const data = snapshot.data()
  if (!data) return null

  const avatar = typeof data.avatar === 'string' ? URL.parse(data.avatar) : null
  return {
    id: snapshot.id,
    handle: typeof data.handle === 'string' ? data.handle.trim() : '',
    display_name: typeof data.display_name === 'string' ? data.display_name.trim() : '',
    bio: typeof data.bio === 'string' ? data.bio.trim() : '',
    avatar: avatar && (avatar.protocol === 'https:' || avatar.protocol === 'http:') &&
      !avatar.username && !avatar.password ? avatar.href : '',
  }
}
