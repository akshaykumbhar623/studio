'use client';

import { collection, orderBy, query } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase, useUser, WithId } from '@/firebase';
import type { TeamMember } from '@/lib/types';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Icons } from '../icons';
import { AddMemberDialog } from './dialogs/add-member-dialog';
import { EmptyState } from './empty-state';
import { Skeleton } from '../ui/skeleton';
import { Avatar, AvatarFallback } from '../ui/avatar';

function MemberItem({ member }: { member: WithId<TeamMember> }) {
  const fallback = member.name.charAt(0).toUpperCase();
  return (
    <div className="flex items-center gap-4 rounded-lg border p-3">
       <Avatar>
          <AvatarFallback>{fallback}</AvatarFallback>
        </Avatar>
      <div className="flex-1">
        <p className="font-medium">{member.name}</p>
        <p className="text-sm text-muted-foreground">{member.role || 'Member'}</p>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}

export function TeamView() {
  const { user } = useUser();
  const firestore = useFirestore();

  const teamQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'users', user.uid, 'teamMembers'), orderBy('createdAt', 'desc')) : null,
    [firestore, user]
  );
  const { data: members, isLoading } = useCollection<TeamMember>(teamQuery);

  const noData = !isLoading && (!members || members.length === 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>Manage your team collaborators.</CardDescription>
        </div>
        <AddMemberDialog />
      </CardHeader>
      <CardContent>
        {isLoading && <LoadingSkeleton />}
        {noData && (
          <EmptyState
            title="No team members"
            description="Get started by adding your first team member."
            icon={<Icons.users className="h-10 w-10 text-muted-foreground" />}
            action={<AddMemberDialog />}
          />
        )}
        {!isLoading && !noData && members && (
          <div className="space-y-4">
            {members.map(member => <MemberItem key={member.id} member={member} />)}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
