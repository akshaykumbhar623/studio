'use client';

import { collection, orderBy, query } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase, useUser, WithId } from '@/firebase';
import type { Note } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Icons } from '../icons';
import { NewNoteDialog } from './dialogs/new-note-dialog';
import { EmptyState } from './empty-state';
import { Skeleton } from '../ui/skeleton';
import { format } from 'date-fns';

function NoteCard({ note }: { note: WithId<Note> }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{note.title}</CardTitle>
        <CardDescription>
          Created: {note.createdAt ? format(note.createdAt.toDate(), 'PPP') : '...'}
        </CardDescription>
      </CardHeader>
      {note.content && (
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3">{note.content}</p>
        </CardContent>
      )}
    </Card>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}


export function NotesView() {
  const { user } = useUser();
  const firestore = useFirestore();

  const notesQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'users', user.uid, 'notes'), orderBy('createdAt', 'desc')) : null,
    [firestore, user]
  );
  const { data: notes, isLoading } = useCollection<Note>(notesQuery);

  const noData = !isLoading && (!notes || notes.length === 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>My Notes</CardTitle>
          <CardDescription>Jot down your thoughts and ideas.</CardDescription>
        </div>
        <NewNoteDialog />
      </CardHeader>
      <CardContent>
        {isLoading && <LoadingSkeleton />}
        {noData && (
          <EmptyState
            title="No notes yet"
            description="Get started by creating your first note."
            icon={<Icons.note className="h-10 w-10 text-muted-foreground" />}
            action={<NewNoteDialog />}
          />
        )}
        {!isLoading && !noData && notes && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map(note => <NoteCard key={note.id} note={note} />)}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
