'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface ArticleBodyProps {
  markdown: string
}

export function ArticleBody({ markdown }: ArticleBodyProps) {
  return (
    <div className="prose prose-cipher max-w-article">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  )
}
