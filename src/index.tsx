import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { VideoPreview } from "@/components/video-preview";
import "./index.css";

const nextSteps = [
  "docs/workshop/00-plan.md を読む",
  "bun run check:env を実行する",
  "Adobe アプリの UI から Illustrator MCP を接続する",
  "assets/exported 配下に素材を準備する",
  "dist/video の書き出し後、下のプレビューで確認する",
];

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-8">
      <div className="flex w-full max-w-xl flex-col gap-6">
        <header className="flex flex-col gap-1">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Claude Adobe MCP Workshop
          </span>
          <h1 className="text-2xl font-semibold text-foreground">
            LP hero loop preview
          </h1>
          <p className="text-sm text-muted-foreground">
            Illustrator と After Effects
            で作った透過ループ動画を、背景を切り替えて確認します。
          </p>
        </header>

        <VideoPreview />

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Next steps</CardTitle>
            <CardDescription>
              ワークショップの進め方チェックリスト
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="flex flex-col gap-2 text-sm">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-2">
                  <Badge variant="secondary" className="shrink-0">
                    {index + 1}
                  </Badge>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline">Skip</Button>
            <Button>Start workshop</Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("root element not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
