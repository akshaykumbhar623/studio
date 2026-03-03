'use client';
    
import {
  addDoc,
  collection,
  serverTimestamp,
  Firestore,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import type { ExamResult } from '@/lib/types';

export function addExamResult(firestore: Firestore, userId: string, resultData: Omit<ExamResult, 'userId' | 'completedAt' | 'id'>) {
    const data = { ...resultData, userId, completedAt: serverTimestamp() };
    const colRef = collection(firestore, 'users', userId, 'examResults');
    return addDoc(colRef, data)
        .catch(error => {
            errorEmitter.emit(
                'permission-error',
                new FirestorePermissionError({
                    path: colRef.path,
                    operation: 'create',
                    requestResourceData: data,
                })
            )
        });
}
