'use client';

import { collection, orderBy, query } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase, useUser, WithId } from '@/firebase';
import type { File, Folder } from '@/lib/types';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Icons } from '../icons';
import { AddFileDialog } from './dialogs/add-file-dialog';
import { NewFolderDialog } from './dialogs/new-folder-dialog';
import { EmptyState } from './empty-state';
import { Skeleton } from '../ui/skeleton';
import { format } from 'date-fns';

function FolderItem({ folder }: { folder: WithId<Folder> }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border p-3">
      <Icons.folder className="h-6 w-6 text-primary" />
      <div className="flex-1">
        <p className="font-medium">{folder.name}</p>
        <p className="text-xs text-muted-foreground">
          Created: {folder.createdAt ? format(folder.createdAt.toDate(), 'PPP') : '...'}
        </p>
      </div>
    </div>
  );
}

function FileItem({ file }: { file: WithId<File> }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border p-3">
      <Icons.file className="h-6 w-6 text-muted-foreground" />
      <div className="flex-1">
        <p className="font-medium">{file.name}</p>
        <p className="text-xs text-muted-foreground">
          Size: {(file.size / 1024).toFixed(2)} MB
        </p>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
    </div>
  );
}

export function FilesView() {
  const { user } = useUser();
  const firestore = useFirestore();

  const foldersQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'users', user.uid, 'folders'), orderBy('createdAt', 'desc')) : null,
    [firestore, user]
  );
  const { data: folders, isLoading: isLoadingFolders } = useCollection<Folder>(foldersQuery);

  const filesQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'users', user.uid, 'files'), orderBy('createdAt', 'desc')) : null,
    [firestore, user]
  );
  const { data: files, isLoading: isLoadingFiles } = useCollection<File>(filesQuery);

  const isLoading = isLoadingFolders || isLoadingFiles;
  const noData = !isLoading && (!folders || folders.length === 0) && (!files || files.length === 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>My Files</CardTitle>
          <CardDescription>Organize and manage your documents.</CardDescription>
        </div>
        <div className="flex gap-2">
          <NewFolderDialog />
          <AddFileDialog />
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && <LoadingSkeleton />}
        {noData && (
          <EmptyState
            title="No files or folders"
            description="Get started by adding a file or creating a new folder."
            icon={<Icons.folder className="h-10 w-10 text-muted-foreground" />}
          />
        )}
        {!isLoading && !noData && (
          <div className="space-y-4">
            {folders && folders.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-lg font-medium">Folders</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {folders.map(folder => <FolderItem key={folder.id} folder={folder} />)}
                </div>
              </div>
            )}
            {files && files.length > 0 && (
              <div className="space-y-2">
                 <h3 className="text-lg font-medium">Files</h3>
                 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {files.map(file => <FileItem key={file.id} file={file} />)}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
