// @ts-check
/**
 * CipherLog Notion セットアップスクリプト
 *
 * 使い方:
 *   NOTION_API_KEY=secret_xxx node scripts/setup-notion.js <親ページのURL>
 *
 * 実行後に .env.local へ NOTION_DATABASE_ID を自動追記します。
 */

const { Client } = require('@notionhq/client')
const fs = require('fs')
const path = require('path')
const readline = require('readline')

// ─── 環境変数を .env.local からも読む ─────────────────────────────────────
const envPath = path.join(__dirname, '..', '.env.local')
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n')
  for (const line of lines) {
    const [key, ...rest] = line.split('=')
    if (key && rest.length && !process.env[key.trim()]) {
      process.env[key.trim()] = rest.join('=').trim()
    }
  }
}

const apiKey = process.env.NOTION_API_KEY
if (!apiKey) {
  console.error('❌  NOTION_API_KEY が設定されていません。')
  console.error('   実行例: NOTION_API_KEY=secret_xxx node scripts/setup-notion.js <親ページURL>')
  process.exit(1)
}

// ─── ページIDを引数または対話入力で取得 ───────────────────────────────────
function parsePageId(input) {
  // URL 形式: https://www.notion.so/xxxxx-<32hex>?v=... or /PageTitle-<32hex>
  const match = input.match(/([0-9a-f]{32})/i)
  if (match) return match[1]
  // ハイフン区切り形式: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
  const hyphen = input.replace(/-/g, '').match(/^[0-9a-f]{32}$/i)
  if (hyphen) return input.replace(/-/g, '')
  return null
}

async function askPageId() {
  if (process.argv[2]) {
    const id = parsePageId(process.argv[2])
    if (!id) {
      console.error('❌  ページIDを正しく取得できませんでした。URLをそのまま貼り付けてください。')
      process.exit(1)
    }
    return id
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  return new Promise((resolve) => {
    rl.question('📋  データベースを作成する親ページのURL（またはID）を貼り付けてください: ', (ans) => {
      rl.close()
      const id = parsePageId(ans.trim())
      if (!id) {
        console.error('❌  ページIDを正しく取得できませんでした。')
        process.exit(1)
      }
      resolve(id)
    })
  })
}

// ─── データベース作成 ──────────────────────────────────────────────────────
async function main() {
  const pageId = await askPageId()
  const notion = new Client({ auth: apiKey })

  console.log('\n⏳  Notionにデータベースを作成中...\n')

  const db = await notion.databases.create({
    parent: { type: 'page_id', page_id: pageId },
    title: [{ type: 'text', text: { content: 'CipherLog Articles' } }],
    properties: {
      Title: { title: {} },
      Description: { rich_text: {} },
      Date: { date: {} },
      Locale: {
        select: {
          options: [
            { name: 'ja', color: 'blue' },
            { name: 'en',  color: 'green' },
          ],
        },
      },
      Slug: { rich_text: {} },
      Domain: {
        select: {
          options: [
            { name: 'security-and-risk-management',         color: 'red' },
            { name: 'asset-security',                       color: 'orange' },
            { name: 'security-architecture-and-engineering',color: 'yellow' },
            { name: 'communication-and-network-security',   color: 'green' },
            { name: 'identity-and-access-management',       color: 'blue' },
            { name: 'security-assessment-and-testing',      color: 'purple' },
            { name: 'security-operations',                  color: 'pink' },
            { name: 'software-development-security',        color: 'gray' },
            { name: 'aws',                                   color: 'yellow' },
            { name: 'azure',                                 color: 'blue' },
          ],
        },
      },
      Featured: { checkbox: {} },
      Tags: { multi_select: { options: [] } },
      Status: {
        select: {
          options: [
            { name: 'Draft',     color: 'gray' },
            { name: 'Published', color: 'green' },
          ],
        },
      },
    },
  })

  const databaseId = db.id
  console.log(`✅  データベースを作成しました！`)
  console.log(`   ID: ${databaseId}\n`)

  // ─── .env.local に書き込む ────────────────────────────────────────────
  let envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : ''

  if (envContent.includes('NOTION_DATABASE_ID=')) {
    envContent = envContent.replace(/NOTION_DATABASE_ID=.*/g, `NOTION_DATABASE_ID=${databaseId}`)
  } else {
    envContent = envContent.trimEnd() + `\nNOTION_DATABASE_ID=${databaseId}\n`
  }

  fs.writeFileSync(envPath, envContent)
  console.log(`📝  .env.local に NOTION_DATABASE_ID を書き込みました。`)
  console.log(`\n🚀  あとはサーバーを再起動すれば完了です！`)
}

main().catch((err) => {
  console.error('❌  エラーが発生しました:', err.message)
  process.exit(1)
})
