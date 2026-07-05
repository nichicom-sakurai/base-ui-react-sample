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
import "./index.css";

const nextSteps = [
  "Read docs/workshop/00-plan.md",
  "Run bun run check:env",
  "Connect Illustrator MCP from the Adobe app UI",
  "Prepare assets under assets/exported",
  "Open web-preview/index.html after rendering videos",
];

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Claude Adobe MCP Workshop</CardTitle>
          <CardDescription>
            Base UI ベースの shadcn コンポーネントによるサンプル画面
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
