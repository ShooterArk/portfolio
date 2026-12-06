import { firebaseDB } from '@/firebase.config';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

export interface UserMeta {
  email: string;
  [key: string]: unknown;
}

/** Saves a lead to Firestore. Resolves to the new document id, or null on failure. */
export const addUserMeta = async (
  userMetaProps: UserMeta
): Promise<string | null> => {
  try {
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
