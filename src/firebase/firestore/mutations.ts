'use client';
    
import {
  addDoc,
  collection,
  serverTimestamp,
  Firestore,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import type { File, Note, TeamMember, ExamResult } from '@/lib/types';

export function addFolder(firestore: Firestore, userId: string, name: string) {
  const data = { name, userId, createdAt: serverTimestamp() };
  const colRef = collection(firestore, 'users', userId, 'folders');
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

export function addFile(firestore: Firestore, userId: string, fileData: Pick<File, 'name' | 'size' | 'folderId'>) {
  const data = { ...fileData, userId, createdAt: serverTimestamp() };
  const colRef = collection(firestore, 'users', userId, 'files');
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

export function addNote(firestore: Firestore, userId: string, noteData: Pick<Note, 'title' | 'content'>) {
    const data = { ...noteData, userId, createdAt: serverTimestamp() };
    const colRef = collection(firestore, 'users', userId, 'notes');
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
  

export function addTeamMember(firestore: Firestore, userId: string, memberData: Pick<TeamMember, 'name' | 'role'>) {
    const data = { ...memberData, userId, createdAt: serverTimestamp() };
    const colRef = collection(firestore, 'users', userId, 'teamMembers');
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
