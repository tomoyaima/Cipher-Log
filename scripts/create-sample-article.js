// @ts-check
/**
 * サンプル記事をNotionに作成するスクリプト
 *
 * 使い方:
 *   node scripts/create-sample-article.js
 */

const { Client } = require('@notionhq/client')
const fs = require('fs')
const path = require('path')

// .env.local を読み込む
const envPath = path.join(__dirname, '..', '.env.local')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const [key, ...rest] = line.split('=')
    if (key && rest.length && !process.env[key.trim()]) {
      process.env[key.trim()] = rest.join('=').trim()
    }
  }
}

const notion = new Client({ auth: process.env.NOTION_API_KEY })

const samples = [
  {
    title: 'ゼロトラストとは何か：「信頼しない、常に検証する」の原則',
    description: 'ゼロトラストアーキテクチャの基本概念と、従来の境界型セキュリティとの違いを解説します。',
    slug: 'what-is-zero-trust',
    locale: 'ja',
    domain: 'security-architecture-and-engineering',
    tags: ['Zero Trust', 'アーキテクチャ', 'ネットワーク'],
    featured: true,
    date: '2026-04-04',
    body: `## ゼロトラストとは

ゼロトラスト（Zero Trust）とは、「何も信頼しない、常に検証する」を原則とするセキュリティモデルです。

従来のセキュリティは「境界型」と呼ばれ、社内ネットワーク内部を信頼し、外部からの侵入を防ぐことに重点を置いていました。しかしクラウドやリモートワークの普及により、境界そのものが曖昧になっています。

## 主要な原則

### 1. すべてのアクセスを検証する

ユーザー、デバイス、アプリケーション、ネットワークを問わず、すべてのアクセスリクエストを検証します。

### 2. 最小権限の原則

ユーザーには業務に必要な最小限の権限のみを付与します。

### 3. 侵害を前提とする

すでに侵害されていることを前提に設計し、横展開（ラテラルムーブメント）を防ぎます。

## 実装のポイント

- **Identity Verification（本人確認）**: MFAの徹底
- **Device Health（デバイス検証）**: エンドポイント保護
- **Network Segmentation（ネットワーク分割）**: マイクロセグメンテーション
- **Data Protection（データ保護）**: 暗号化と分類

## まとめ

ゼロトラストは製品ではなく戦略です。段階的に導入し、継続的に改善していくことが重要です。`,
  },
  {
    title: 'What is Zero Trust: The "Never Trust, Always Verify" Principle',
    description: 'An introduction to Zero Trust Architecture and how it differs from traditional perimeter-based security.',
    slug: 'what-is-zero-trust',
    locale: 'en',
    domain: 'security-architecture-and-engineering',
    tags: ['Zero Trust', 'Architecture', 'Network'],
    featured: false,
    date: '2026-04-04',
    body: `## What is Zero Trust?

Zero Trust is a security model based on the principle of "never trust, always verify." No user, device, or network is trusted by default — even inside the corporate perimeter.

## Core Principles

### 1. Verify Explicitly

Always authenticate and authorize based on all available data points.

### 2. Use Least Privilege Access

Limit user access with just-in-time and just-enough access.

### 3. Assume Breach

Minimize blast radius and segment access. Verify end-to-end encryption.

## Key Implementation Areas

- **Identity**: Strong MFA, conditional access
- **Devices**: Endpoint compliance checks
- **Networks**: Micro-segmentation
- **Data**: Classification and encryption

## Summary

Zero Trust is a strategy, not a product. Start small, measure, and iterate.`,
  },
]

async function createArticle(sample) {
  const children = sample.body.split('\n').map((line) => {
    if (line.startsWith('## ')) {
      return {
        object: 'block',
        type: 'heading_2',
        heading_2: { rich_text: [{ type: 'text', text: { content: line.replace('## ', '') } }] },
      }
    }
    if (line.startsWith('### ')) {
      return {
        object: 'block',
        type: 'heading_3',
        heading_3: { rich_text: [{ type: 'text', text: { content: line.replace('### ', '') } }] },
      }
    }
    if (line.startsWith('- ')) {
      return {
        object: 'block',
        type: 'bulleted_list_item',
        bulleted_list_item: { rich_text: [{ type: 'text', text: { content: line.replace('- ', '') } }] },
      }
    }
    if (line.trim() === '') return null
    return {
      object: 'block',
      type: 'paragraph',
      paragraph: { rich_text: [{ type: 'text', text: { content: line } }] },
    }
  }).filter(Boolean)

  await notion.pages.create({
    parent: { database_id: process.env.NOTION_DATABASE_ID },
    properties: {
      Title:       { title: [{ text: { content: sample.title } }] },
      Description: { rich_text: [{ text: { content: sample.description } }] },
      Date:        { date: { start: sample.date } },
      Locale:      { select: { name: sample.locale } },
      Slug:        { rich_text: [{ text: { content: sample.slug } }] },
      Domain:      { select: { name: sample.domain } },
      Featured:    { checkbox: sample.featured },
      Tags:        { multi_select: sample.tags.map((t) => ({ name: t })) },
      Status:      { select: { name: 'Published' } },
    },
    children,
  })

  console.log(`✅  "${sample.title}" を作成しました`)
}

async function main() {
  console.log('⏳  サンプル記事を作成中...\n')
  for (const sample of samples) {
    await createArticle(sample)
  }
  console.log('\n🚀  完了！Notionのデータベースを確認してください。')
}

main().catch((err) => {
  console.error('❌  エラー:', err.message)
  process.exit(1)
})
