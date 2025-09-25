'use client';

import { useEffect, useState, useRef } from 'react';
import { onSnapshot, type DocumentReference, type DocumentData } from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface DocData<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export function useDoc<T extends DocumentData>(docRef: DocumentReference<T> | null) {
  const [docState, setDocState] = useState<DocData<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const docRefStr = docRef ? docRef.path : null;
  const docRefMemo = useRef(docRef);

  useEffect(() => {
    if (!docRef) {
      setDocState({ data: null, loading: false, error: null });
      return;
    }

    if (docRefMemo.current?.path !== docRef.path) {
        docRefMemo.current = docRef;
    }

    const unsubscribe = onSnapshot(
      docRef,
      (doc) => {
        setDocState({
          data: doc.exists() ? doc.data() : null,
          loading: false,
          error: null,
        });
      },
      async (err) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'get',
        });
        errorEmitter.emit('permission-error', permissionError);
        setDocState({ data: null, loading: false, error: permissionError });
      }
    );

    return () => unsubscribe();
  }, [docRefStr]);

  return docState;
}
