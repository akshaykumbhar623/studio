import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Icons } from '@/components/icons';
import { ExplanationTab } from '@/components/ai-assistant/explanation-tab';
import { GenerationTab } from '@/components/ai-assistant/generation-tab';

export default function AiAssistantPage() {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">AI Study Assistant</h1>
        <p className="text-muted-foreground">Your personal AI tutor for Life Sciences and Biotechnology.</p>
      </div>

      <Tabs defaultValue="explain" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="explain">
            <Icons.lightbulb className="mr-2 h-4 w-4" />
            Explain Concept
          </TabsTrigger>
          <TabsTrigger value="generate">
            <Icons.add className="mr-2 h-4 w-4" />
            Generate Questions
          </TabsTrigger>
        </TabsList>
        <TabsContent value="explain">
          <ExplanationTab />
        </TabsContent>
        <TabsContent value="generate">
          <GenerationTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
