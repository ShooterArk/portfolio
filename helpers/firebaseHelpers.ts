export interface UserMeta {
  email: string;
  [key: string]: unknown;
}

/**
 * Saves a lead to Firestore. Resolves to the new document id, or null on failure.
 *
 * Firebase is imported on first submit rather than at module load: the
 * Firestore SDK is ~150 KB of JS that the page doesn't need until a form is
 * sent, and keeping it out of the initial bundle helps LCP.
 */
export const addUserMeta = async (
  userMetaProps: UserMeta
): Promise<string | null> => {
  try {
    const [{ firebaseDB }, { addDoc, collection, serverTimestamp }] =
      await Promise.all([import('@/firebase.config'), import('firebase/firestore')]);
    const response = await addDoc(collection(firebaseDB, 'leads'), {
      ...userMetaProps,
      createdAt: serverTimestamp(),
    });
    console.log('AddDoc response', response.id, response);
    return response.id;
  } catch (err) {
    console.log('Unable to register a user in firebase', err);
    return null;
  }
};
