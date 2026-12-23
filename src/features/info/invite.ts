import { doc, getDoc } from 'firebase/firestore';
import { getDb } from '../../lib/firebase';

/** The link a friend taps to join with the code already filled in. After the #, so it never reaches a server log. */
export const inviteLink = (code: string, origin = location.origin) => `${origin}/#/join/${encodeURIComponent(code)}`;

/** The code this device joined with. */
async function myCode(tripId: string, uid: string): Promise<string | undefined> {
  return (await getDoc(doc(getDb(), `trips/${tripId}/members/${uid}`))).data()?.code;
}

/** Opens the phone's share sheet, or copies the link where there is none. */
export async function shareInvite(trip: { id: string; title: string }, uid: string): Promise<'shared' | 'copied' | 'failed'> {
  try {
    const code = await myCode(trip.id, uid);
    if (!code) return 'failed';
    const url = inviteLink(code);
    if (navigator.share) {
      await navigator.share({ title: trip.title, text: `加入「${trip.title}」`, url });
      return 'shared';
    }
    await navigator.clipboard.writeText(url);
    return 'copied';
  } catch (e) {
    return e instanceof DOMException && e.name === 'AbortError' ? 'shared' : 'failed';
  }
}
