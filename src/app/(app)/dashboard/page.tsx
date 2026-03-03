'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FilesView } from '@/components/dashboard/files-view';
import { NotesView } from '@/components/dashboard/notes-view';
import { TeamView } from '@/components/dashboard/team-view';
import { Icons } from '@/components/icons';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Manage your files, notes, and team members.</p>
      </div>

      <Tabs defaultValue="files" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="files">
            <Icons.file className="mr-2 h-4 w-4" />
            My Files
          </TabsTrigger>
          <TabsTrigger value="notes">
            <Icons.note className="mr-2 h-4 w-4" />
            My Notes
          </TabsTrigger>
          <TabsTrigger value="team">
            <Icons.users className="mr-2 h-4 w-4" />
            Team Members
          </TabsTrigger>
        </TabsList>
        <TabsContent value="files" className="mt-6">
          <FilesView />
        </TabsContent>
        <TabsContent value="notes" className="mt-6">
          <NotesView />
        </TabsContent>
        <TabsContent value="team" className="mt-6">
          <TeamView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
