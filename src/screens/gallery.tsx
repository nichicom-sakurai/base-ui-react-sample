import type { ComponentType } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AuthScreen from "./auth-screen";
import BillingScreen from "./billing-screen";
import DashboardScreen from "./dashboard-screen";
import ListDetailScreen from "./list-detail-screen";
import OnboardingScreen from "./onboarding-screen";
import ResourceFormScreen from "./resource-form-screen";
import SettingsScreen from "./settings-screen";
import StatusScreen from "./status-screens";

export interface ScreenDefinition {
  key: string;
  title: string;
  description: string;
  component: ComponentType<{
    onBack: () => void;
    onNavigate: (key: string) => void;
  }>;
}

// 以降のタスクで `import XxxScreen from "./xxx-screen"` と
// 配列要素を追加していく。
export const SCREENS: ScreenDefinition[] = [
  {
    key: "auth",
    title: "認証",
    description: "ログイン・サインアップ・パスワード再設定",
    component: AuthScreen,
  },
  {
    key: "dashboard",
    title: "ダッシュボード",
    description: "統計カード・月次推移チャート・最近のアクティビティ",
    component: DashboardScreen,
  },
  {
    key: "list",
    title: "メンバー一覧",
    description: "検索・絞り込み・ページングを備えた一覧画面",
    component: ListDetailScreen,
  },
  {
    key: "form",
    title: "新規作成フォーム",
    description: "バリデーション付きのCRUDフォーム画面",
    component: ResourceFormScreen,
  },
  {
    key: "settings",
    title: "設定",
    description: "タブ切り替え式のアカウント設定画面",
    component: SettingsScreen,
  },
  {
    key: "status",
    title: "状態画面",
    description: "空状態・404・403・エラーの4バリエーション",
    component: StatusScreen,
  },
  {
    key: "billing",
    title: "プラン/請求",
    description: "現在のプラン確認とプラン変更のアプリ内画面",
    component: BillingScreen,
  },
  {
    key: "onboarding",
    title: "オンボーディング",
    description: "複数ステップのセットアップウィザード",
    component: OnboardingScreen,
  },
];

export function ScreensGallery() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const activeScreen = SCREENS.find((screen) => screen.key === activeKey);
  if (activeScreen) {
    const ActiveComponent = activeScreen.component;
    return (
      <ActiveComponent
        onBack={() => setActiveKey(null)}
        onNavigate={(key) => setActiveKey(key)}
      />
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-8">
      <header className="flex flex-col gap-1">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Screen Patterns
        </span>
        <h2 className="text-2xl font-semibold text-foreground">画面パターン</h2>
        <p className="text-sm text-muted-foreground">
          コンポーネントを組み合わせた、実際のシステムで使われる画面の実例です。
        </p>
      </header>

      {SCREENS.length === 0 ? (
        <p className="text-sm text-muted-foreground">準備中です。</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {SCREENS.map((screen) => (
            <Card key={screen.key}>
              <CardHeader>
                <CardTitle>{screen.title}</CardTitle>
                <CardDescription>{screen.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button onClick={() => setActiveKey(screen.key)}>開く</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
