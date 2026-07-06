import { lazy, StrictMode, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScreensGallery } from "@/screens/gallery";
import "./index.css";

const ActionsSection = lazy(() => import("@/sections/actions-section"));
const ChartSection = lazy(() => import("@/sections/chart-section"));
const ChatSection = lazy(() => import("@/sections/chat-section"));
const DataDisplaySection = lazy(
  () => import("@/sections/data-display-section"),
);
const FeedbackSection = lazy(() => import("@/sections/feedback-section"));
const FormsSection = lazy(() => import("@/sections/forms-section"));
const LayoutSection = lazy(() => import("@/sections/layout-section"));
const NavigationSection = lazy(() => import("@/sections/navigation-section"));
const OverlaysSection = lazy(() => import("@/sections/overlays-section"));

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

type Category = (typeof CATEGORIES)[number];
type CategoryValue = Category["value"];
type ViewMode = "components" | "screens";

function isCategoryValue(value: unknown): value is CategoryValue {
  return (
    typeof value === "string" &&
    CATEGORIES.some((category) => category.value === value)
  );
}

function CategoryContent({
  activeCategory,
  category,
}: {
  activeCategory: CategoryValue;
  category: Category;
}) {
  const Component = category.component;

  useEffect(() => {
    if (category.value !== activeCategory) {
      return;
    }

    const resetScroll = () => window.scrollTo(0, 0);
    resetScroll();

    const frameId = window.requestAnimationFrame(resetScroll);
    const timeoutId = window.setTimeout(resetScroll, 0);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, [activeCategory, category.value]);

  return <Component />;
}

function App() {
  const [mode, setMode] = useState<ViewMode>("components");
  const [activeCategory, setActiveCategory] =
    useState<CategoryValue>("actions");

  function handleCategoryChange(value: unknown) {
    if (!isCategoryValue(value) || value === activeCategory) {
      return;
    }

    setActiveCategory(value);
  }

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

              <Tabs value={activeCategory} onValueChange={handleCategoryChange}>
                <TabsList className="flex h-auto flex-wrap justify-start gap-1 group-data-horizontal/tabs:h-auto">
                  {CATEGORIES.map((category) => (
                    <TabsTrigger key={category.value} value={category.value}>
                      {category.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <Suspense
                  fallback={
                    <p className="p-4 text-sm text-muted-foreground">
                      読み込み中...
                    </p>
                  }
                >
                  {CATEGORIES.map((category) => (
                    <TabsContent key={category.value} value={category.value}>
                      <CategoryContent
                        activeCategory={activeCategory}
                        category={category}
                      />
                    </TabsContent>
                  ))}
                </Suspense>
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
