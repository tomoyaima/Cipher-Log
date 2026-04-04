# CipherLog プロジェクトコンテキスト

## プロジェクト概要
セキュリティ知識をわかりやすく発信するバイリンガル（日英）メディアサイト。
CISSP資格維持（CPE活動）を兼ねた個人ポートフォリオ兼メディア。

## サイト名
**CipherLog**

## ターゲット読者
- ITエンジニア・開発者
- セキュリティ初心者・学習者
- CISSP受験予定者

## 技術スタック
- **フレームワーク**: Next.js 14（App Router + RSC）
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS + shadcn/ui
- **記事管理**: MDX + Contentlayer
- **多言語**: next-intl（/ja・/enルーティング）
- **デプロイ**: Vercel
- **バージョン管理**: GitHub
- **解析**: Vercel Analytics

## デザイン方針
- Notion・Linear風のクリーン・プロフェッショナルなトーン
- アクセントカラー: グリーン（#1D9E75）
- ダークモード対応
- 余白重視・モノクロベース

## サイト構成

### ページ一覧
1. **トップページ** (`/`)
   - Featuredカード（大）
   - Latestグリッド（2カラム）
   - サイドバー: CISSPドメイン別カテゴリ一覧 + Aboutリンク

2. **記事詳細ページ** (`/[slug]`)
   - MDXレンダリング
   - タグ・日付・読了時間表示
   - 日英ラベル（JP / EN）

3. **Aboutページ** (`/about`)
   - プロフィールヘッダー（アバター・名前・バッジ）
   - サイト説明文
   - 出版物一覧
   - 資格・認定一覧（グループ別）
   - SNSリンク集

### Aboutページ掲載情報

**本人情報**
- 名前: 今村 友哉
- 肩書: Cloud Security Engineer · Tokyo

**資格・認定**

ISC2:
- Associate of ISC2（2026年4月〜2027年4月）

IPA:
- 情報処理安全確保支援士（2024年12月）
- 応用情報技術者試験（2023年1月）
- 基本情報技術者（2018年11月）

Microsoft:
- マイクロソフト認定: Azure 開発者アソシエイト（2025年7月〜2026年7月）
- Microsoft Certified: Azure Solutions Architect Expert（2023年8月〜2025年8月）
- Microsoft Certified: Azure Administrator Associate（2023年6月〜2025年6月）
- Microsoft Certified: Azure Fundamentals（2023年6月〜2025年6月）

AWS:
- AWS Certified Developer – Associate（2024年8月〜2027年8月）
- AWS Certified Solutions Architect – Associate（2023年12月〜2026年12月）
- AWS Certified Cloud Practitioner（2022年12月〜2026年12月）

その他:
- TOEIC 公開テスト 665点（2019年4月）

**出版物**
1. "A New Algorithm for Displaying Images With High Resolution Using a Directional Volumetric Display With Threads and a Projector" — IEEE Access · 2022年2月
2. "Development of A Directional Volumetric Display for High Resolution Using Water Drops" — The 27th International Display Workshops (IDW'20) · 2020年12月
3. "Development of a multilingual digital signage system using a directional volumetric display and language identification" — OSA Continuum · 2020年11月
4. "水滴を用いた指向性ボリュームディスプレイの開発" — FIT2020第19回情報科学技術フォーラム · 2020年9月

## カテゴリ（CISSPドメインベース）
1. Security & Risk Management
2. Asset Security
3. Security Architecture & Engineering
4. Communication & Network Security
5. Identity & Access Management (IAM)
6. Security Assessment & Testing
7. Security Operations
8. Software Development Security

## 記事フォーマット（MDXフロントマター）
```yaml
---
title: "記事タイトル"
titleEn: "Article Title in English"
date: "2025-06-12"
category: "Access Control"
tags: ["Zero Trust", "IAM"]
lang: "ja" # ja | en | both
readingTime: 8
featured: true
excerpt: "記事の概要（日本語）"
excerptEn: "Article excerpt in English"
---
```

## 現在の状況
- ローカル環境で動作確認済み
- 日英切り替え（/ja・/en）動作確認済み

## 残りのTODO
- [ ] デザインの調整（プロトタイプに近づける）
- [ ] 記事投稿機能の整備（MDXで実際に記事を書けるようにする）
- [ ] Vercelにデプロイ
- [ ] 独自ドメイン設定

## デザインプロトタイプの参考
プロトタイプで確定したデザイン要素：
- ナビ: ロゴ（緑ドット + CipherLog）+ Articles / CISSP Guide / Topics / EN JP / About
- カードスタイル: 0.5px border、border-radius-lg、ホバーで border-color 変化
- タグ: カテゴリ別カラー（Access Control=緑、Cryptography=紫、Network=青、CISSP=アンバー）
- 日英ラベル: 小さいボーダーバッジ（JP / EN）
- サイドバー: ドメイン別リスト + article数カウント
- Aboutページ: アバター（イニシャル）+ 資格グループ別カード + 出版物カード
