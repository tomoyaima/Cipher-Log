// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer/source-files";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
var Article = defineDocumentType(() => ({
  name: "Article",
  filePathPattern: "articles/**/*.mdx",
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    description: { type: "string", required: true },
    date: { type: "date", required: true },
    locale: { type: "enum", options: ["en", "ja"], required: true },
    slug: { type: "string", required: true },
    domain: {
      type: "enum",
      options: [
        "security-and-risk-management",
        "asset-security",
        "security-architecture-and-engineering",
        "communication-and-network-security",
        "identity-and-access-management",
        "security-assessment-and-testing",
        "security-operations",
        "software-development-security"
      ],
      required: true
    },
    featured: { type: "boolean", default: false },
    tags: { type: "list", of: { type: "string" }, default: [] },
    coverImage: { type: "string", required: false }
  },
  computedFields: {
    url: {
      type: "string",
      resolve: (doc) => `/${doc.locale}/articles/${doc.slug}`
    },
    readingTimeMinutes: {
      type: "number",
      resolve: (doc) => {
        const wpm = 200;
        const words = doc.body.raw.split(/\s+/).length;
        return Math.ceil(words / wpm);
      }
    }
  }
}));
var contentlayer_config_default = makeSource({
  contentDirPath: "content",
  documentTypes: [Article],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "wrap" }],
      [
        rehypePrettyCode,
        {
          theme: { dark: "github-dark", light: "github-light" },
          keepBackground: false
        }
      ]
    ]
  }
});
export {
  Article,
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-MFSTE3RK.mjs.map
