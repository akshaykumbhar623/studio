import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Icons } from "@/components/icons";

export default function ExamPage() {
  return (
    <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Icons.exam className="h-8 w-8 text-primary" />
          </div>
          <CardTitle>Exam Mode Coming Soon!</CardTitle>
          <CardDescription>
            Get ready to simulate real exam conditions with full-length timed tests.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature is currently under development. Stay tuned for updates!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
