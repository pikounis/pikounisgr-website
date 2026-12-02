import { Observable } from 'rxjs';
import { collection, doc, onSnapshot } from 'firebase/firestore';

import { db } from './firebase';

// Each Observable returns Firestore's unsubscribe function as its teardown.
const Collection$ = (collectionPath) => new Observable((observer) => onSnapshot(
    collection(db, collectionPath),
    (querySnapshot) => {
        querySnapshot.forEach((snapshot) => {
            observer.next(snapshot.data());
        });
    },
    (error) => observer.error(error),
    () => observer.complete(),
));

const Document$ = (collectionPath, documentPath) => new Observable((observer) => onSnapshot(
    doc(db, collectionPath, documentPath),
    (snapshot) => {
        observer.next(snapshot.data());
    },
    (error) => observer.error(error),
    () => observer.complete(),
));

export { Collection$, Document$ };
