import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScreensGallery } from "@/screens/gallery";
import ActionsSection from "@/sections/actions-section";
import ChartSection from "@/sections/chart-section";
import ChatSection from "@/sections/chat-section";
import DataDisplaySection from "@/sections/data-display-section";
import FeedbackSection from "@/sections/feedback-section";
import FormsSection from "@/sections/forms-section";
import LayoutSection from "@/sections/layout-section";
import NavigationSection from "@/sections/navigation-section";
import OverlaysSection from "@/sections/overlays-section";
import "./index.css";

const CATEGORIES = [
  { value: "actions", label: "アクション", component: ActionsSection },
  { value: "forms", label: "フォーム", component: FormsSection },
  { value: "overlays", label: "オーバーレイ", component: OverlaysSection },
  {
    value: "navigation",
    label: "ナビゲーション",
    component: NavigationSection,
  },
  { value: "layout", label: "レイアウト", component: LayoutSection },
  { value: "data-display", label: "データ表示", component: DataDisplaySection },
  { value: "feedback", label: "フィードバック", component: FeedbackSection },
  { value: "chat", label: "チャット", component: ChatSection },
  { value: "chart", label: "チャート", component: ChartSection },
] as const;

type ViewMode = "components" | "screens";

function App() {
  const [mode, setMode] = useState<ViewMode>("components");

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <div className="flex justify-center border-b p-4">
          <ToggleGroup
            value={[mode]}
            onValueChange={(next) => {
              if (next.length > 0) {
                setMode(next[0] as ViewMode);
              }
            }}
          >
            <ToggleGroupItem value="components">コンポーネント</ToggleGroupItem>
            <ToggleGroupItem value="screens">画面パターン</ToggleGroupItem>
          </ToggleGroup>
        </div>

        {mode === "components" ? (
          <main className="p-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  Base UI React Sample
                </span>
                <h1 className="text-2xl font-semibold text-foreground">
                  Component showcase
                </h1>
                <p className="text-sm text-muted-foreground">
                  @base-ui/react を shadcn CLI
                  経由でラップした全コンポーネントのサンプルです。
                </p>
              </header>

              <Tabs defaultValue="actions">
                <TabsList className="flex h-auto flex-wrap justify-start gap-1 group-data-horizontal/tabs:h-auto">
                  {CATEGORIES.map((category) => (
                    <TabsTrigger key={category.value} value={category.value}>
                      {category.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {CATEGORIES.map((category) => (
                  <TabsContent key={category.value} value={category.value}>
                    <category.component />
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </main>
        ) : (
          <ScreensGallery />
        )}
      </div>
      <Toaster />
    </TooltipProvider>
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
