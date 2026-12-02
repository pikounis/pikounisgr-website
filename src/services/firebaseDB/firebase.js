import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

import firebaseConfig from './config';

// Modular Firebase SDK (v9+). The v8 code imported 'firebase/performance' but never
// started it; call getPerformance(app) from 'firebase/performance' to enable it.
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, app as firebase, db };
export default app;
