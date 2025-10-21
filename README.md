# Todo App - クリーンアーキテクチャー

Next.js、TypeScript、shadcn/ui、Tailwind CSS、そしてクリーンアーキテクチャーの原則に基づいて構築された、モダンで機能豊富なTodoアプリケーションです。

## 特徴

### 機能
- **タスク管理**: タスクの作成、完了、削除、フィルタリング（すべて/未完了/完了済み）
- **カレンダービュー**: タスクをカレンダー形式で表示・管理
- **週間タスク**: 週ごとのタスク管理機能
- **優先度設定**: タスクに優先度（低/中/高）を設定可能
- **期限設定**: タスクに期限を設定可能

### 技術スタック

#### フロントエンド
- **Next.js 14** - App Routerを使用したReactフレームワーク
- **TypeScript** - 型安全性の確保
- **shadcn/ui** - 美しいUIコンポーネントライブラリ
- **Tailwind CSS** - ユーティリティファーストCSSフレームワーク
- **Lucide React** - アイコンライブラリ
- **date-fns** - 日付処理ライブラリ

#### バックエンド
- **Next.js API Routes** - サーバーサイドAPI
- **Prisma** - ORM（現在はInMemory実装を使用）
- **SQLite** - データベース（予定）

#### アーキテクチャ
- **クリーンアーキテクチャー**: ビジネスロジックとインフラストラクチャーの分離
- **アトミックデザイン**: UIコンポーネントの階層的な設計
  - Atoms: Button, Input, Checkbox, Card等
  - Molecules: TodoItem, TodoForm, FilterButtons等
  - Organisms: TodoList, CalendarView, WeeklyTaskList等

## プロジェクト構造

```
src/
├── core/                    # ドメイン層
│   ├── entities/           # エンティティ（Todo, CalendarEvent, WeeklyTask等）
│   ├── usecases/           # ユースケース（ビジネスロジック）
│   └── repositories/       # リポジトリインターフェース
├── infrastructure/          # インフラストラクチャー層
│   ├── database/           # データベース接続（Prisma）
│   └── repositories/       # リポジトリ実装（Prisma/InMemory）
├── presentation/            # プレゼンテーション層
│   └── components/         # UIコンポーネント（アトミックデザイン）
│       ├── atoms/          # 基本的なUIコンポーネント
│       ├── molecules/      # 複合UIコンポーネント
│       ├── organisms/      # 複雑なUIコンポーネント
│       └── templates/      # ページテンプレート
└── app/                    # Next.js App Router
    ├── api/                # API Routes
    ├── calendar/           # カレンダーページ
    ├── weekly/             # 週間タスクページ
    └── page.tsx            # メインページ（タスク一覧）
```

## セットアップ

### 前提条件
- Node.js 18以上
- npm または yarn

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

アプリケーションは `http://localhost:3000` で起動します。

### ビルド

```bash
# プロダクションビルド
npm run build

# プロダクションサーバーの起動
npm start
```

## 開発

### 利用可能なスクリプト

```bash
npm run dev        # 開発サーバーを起動
npm run build      # プロダクション用にビルド
npm start          # プロダクションサーバーを起動
npm run lint       # コードのリント
```

### データベース（今後の実装予定）

Prismaを使用したSQLiteデータベースの統合を予定しています。

```bash
npm run db:push      # データベーススキーマをプッシュ
npm run db:studio    # Prisma Studioを起動
npm run db:generate  # Prismaクライアントを生成
```

## アーキテクチャーの特徴

### クリーンアーキテクチャー

このプロジェクトは、Uncle Bobのクリーンアーキテクチャーの原則に従っています：

1. **エンティティ層** (`src/core/entities/`): ビジネスオブジェクトとルール
2. **ユースケース層** (`src/core/usecases/`): アプリケーション固有のビジネスルール
3. **インターフェースアダプター層** (`src/presentation/`): データの変換とUI
4. **フレームワーク/ドライバー層** (`src/infrastructure/`, `src/app/`): 外部ツールとフレームワーク

### 依存関係の逆転

外側の層は内側の層に依存しますが、内側の層は外側の層を知りません。これにより：
- ビジネスロジックがフレームワークから独立
- テストが容易
- データベースやUIの変更が容易

## 今後の機能

- [ ] Prismaを使用したSQLiteデータベースの統合
- [ ] Google Calendar API連携
- [ ] カレンダー同期機能
- [ ] タスクのドラッグ&ドロップ
- [ ] タスクの検索機能
- [ ] ダークモード対応
- [ ] データのエクスポート/インポート
- [ ] リマインダー機能

## ライセンス

MIT License

## 貢献

プルリクエストを歓迎します。大きな変更の場合は、まずissueを開いて変更内容を議論してください。
