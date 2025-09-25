'use client';

import { useEffect, useState, useRef } from 'react';
import {
  onSnapshot,
  type Query,
  type DocumentData,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface CollectionData<T> {
  data: T[];
  loading: boolean;
  error: Error | null;
}

export function useCollection<T extends DocumentData>(query: Query<T> | null) {
  const [collectionState, setCollectionState] = useState<CollectionData<T>>({
    data: [],
    loading: true,
    error: null,
  });
  
  const queryMemo = useRef(query);

  useEffect(() => {
    if (!query) {
      setCollectionState({ data: [], loading: false, error: null });
      return;
    }
    
    // Simple deep comparison for query objects
    const queryChanged = JSON.stringify(queryMemo.current) !== JSON.stringify(query);

    if (queryChanged) {
        queryMemo.current = query;
    }

    const unsubscribe = onSnapshot(
      query,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => doc.data());
        setCollectionState({ data, loading: false, error: null });
      },
      async (err) => {
        const permissionError = new FirestorePermissionError({
            path: 'collection', // path is not available on query object
            operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        setCollectionState({ data: [], loading: false, error: permissionError });
      }
    );

    return () => unsubscribe();
  }, [query]);

  return collectionState;
}
