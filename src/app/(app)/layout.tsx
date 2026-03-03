'use client';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait for user state to be determined
    }

    if (!user) {
      router.push('/login');
      return;
    }

    // This is a fallback. If a logged-in but unverified user reaches
    // this layout, sign them out and redirect to login.
    if (!user.emailVerified) {
      auth.signOut();
      router.push('/login');
    }
  }, [user, isUserLoading, router, auth]);

  // Show a loading screen while user state is loading or if the user is not verified yet
  if (isUserLoading || !user || !user.emailVerified) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Icons.logo className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <>
      <AppSidebar />
      <div className="flex flex-col flex-1">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6 md:hidden">
          <SidebarTrigger asChild>
             <Button size="icon" variant="outline" className="sm:hidden">
                <Icons.menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
          </SidebarTrigger>
          <div className="flex items-center gap-2 font-semibold">
              <Icons.logo className="h-6 w-6 text-primary" />
              <span>BioRanker</span>
          </div>
        </header>
        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </SidebarInset>
      </div>
    </>
  );
}
