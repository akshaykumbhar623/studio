import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Icons } from "@/components/icons";

export default function SettingsPage() {
  return (
    <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Icons.settings className="h-8 w-8 text-primary" />
          </div>
          <CardTitle>Settings Coming Soon!</CardTitle>
          <CardDescription>
            Soon you'll be able to manage your profile and preferences here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature is currently under development.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
