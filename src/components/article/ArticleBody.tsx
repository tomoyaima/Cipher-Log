import ReactMarkdown from 'react-markdown'

interface ArticleBodyProps {
  markdown: string
}

export function ArticleBody({ markdown }: ArticleBodyProps) {
  return (
    <div className="prose prose-cipher max-w-article">
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  )
}
