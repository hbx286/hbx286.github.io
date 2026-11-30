import MarkdownIt from 'markdown-it'

export interface NoteHeading {
  id: string
  title: string
  level: number
}

export interface RenderedNote {
  html: string
  headings: NoteHeading[]
}

const markdown = new MarkdownIt({
  html: false,
  linkify: true,
})

const renderFence = markdown.renderer.rules.fence!
const shellLanguages = new Set(['bash', 'sh', 'shell', 'zsh'])
const copyButton = `
  <button type="button" class="copy-code-button" aria-label="复制命令" title="复制命令" aria-live="polite">
    <svg class="copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="8" width="12" height="12" rx="2"/>
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>
    </svg>
    <svg class="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m5 12 4 4L19 6"/>
    </svg>
  </button>
`.trim()

markdown.renderer.rules.fence = (tokens, index, options, env, self) => {
  const fence = tokens[index]
  const code = renderFence(tokens, index, options, env, self)
  const language = fence?.info.trim().split(/\s+/)[0]?.toLowerCase()

  if (!language || !shellLanguages.has(language)) return code

  return `<div class="shell-code-block">${copyButton}${code}</div>`
}

function headingSlug(title: string): string {
  return (
    title
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-') || 'section'
  )
}

export function renderNote(source: string): RenderedNote {
  const tokens = markdown.parse(source, {})
  const headings: NoteHeading[] = []
  const usedIds = new Set<string>()

  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]
    if (token?.type !== 'heading_open') continue

    const inline = tokens[index + 1]
    const title = (
      inline?.children?.map((child) => child.content).join('') ??
      inline?.content ??
      ''
    ).trim()
    if (!title) continue

    const base = headingSlug(title)
    let id = base
    let suffix = 2
    while (usedIds.has(id)) {
      id = `${base}-${suffix++}`
    }
    usedIds.add(id)
    const level = Number(token.tag.slice(1))

    token.attrSet('id', id)
    if (level >= 2 && level <= 3) {
      headings.push({ id, title, level })
    }
  }

  return {
    html: markdown.renderer.render(tokens, markdown.options, {}),
    headings,
  }
}
