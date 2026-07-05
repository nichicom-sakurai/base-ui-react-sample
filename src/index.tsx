import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Badge } from "@/components/ui/badge";
import { Button, type buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import "./index.css";

type ButtonVariant = NonNullable<
  Parameters<typeof buttonVariants>[0]
>["variant"];

const BUTTON_VARIANTS: NonNullable<ButtonVariant>[] = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
];

const BADGE_VARIANTS = [
  "default",
  "secondary",
  "outline",
  "destructive",
] as const;

const DENSITY_OPTIONS = ["compact", "comfortable", "spacious"] as const;
type Density = (typeof DENSITY_OPTIONS)[number];

function App() {
  const [density, setDensity] = useState<Density>("comfortable");

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-8">
      <div className="flex w-full max-w-xl flex-col gap-6">
        <header className="flex flex-col gap-1">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Base UI React Sample
          </span>
          <h1 className="text-2xl font-semibold text-foreground">
            Component showcase
          </h1>
          <p className="text-sm text-muted-foreground">
            @base-ui/react を shadcn CLI
            経由でラップしたコンポーネントのサンプルです。
          </p>
        </header>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>
              variant ごとの見た目を並べています
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {BUTTON_VARIANTS.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>
              ステータス表示などに使う小さなラベル
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {BADGE_VARIANTS.map((variant) => (
              <Badge key={variant} variant={variant}>
                {variant}
              </Badge>
            ))}
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Toggle group</CardTitle>
            <CardDescription>
              選択中の表示密度: <Badge variant="secondary">{density}</Badge>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ToggleGroup
              value={[density]}
              onValueChange={(next) => {
                if (next.length > 0) {
                  setDensity(next[0] as Density);
                }
              }}
              className="gap-1.5"
            >
              {DENSITY_OPTIONS.map((option) => (
                <ToggleGroupItem key={option} value={option} variant="outline">
                  {option}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </CardContent>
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
