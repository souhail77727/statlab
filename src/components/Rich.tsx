import katex from 'katex'
import { Fragment, memo, type ReactNode } from 'react'

const cache = new Map<string, string>()

function renderTex(tex: string, display: boolean): string {
  const key = (display ? 'D:' : 'I:') + tex
  let html = cache.get(key)
  if (!html) {
    html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore' })
    cache.set(key, html)
  }
  return html
}

export const Tex = memo(function Tex({ tex, display = false, className }: { tex: string; display?: boolean; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: renderTex(tex, display) }} />
})

const INLINE = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*|==[^=]+?==|\*[^*\s][^*]*?\*)/g

export function inline(text: string): ReactNode[] {
  const parts = text.split(INLINE)
  return parts.map((p, i) => {
    if (!p) return null
    if (p.startsWith('$$') && p.endsWith('$$') && p.length > 4) return <Tex key={i} tex={p.slice(2, -2)} display />
    if (p.startsWith('$') && p.endsWith('$') && p.length > 2) return <Tex key={i} tex={p.slice(1, -1)} />
    if (p.startsWith('**') && p.endsWith('**') && p.length > 4) return <strong key={i} className="font-semibold text-zinc-900">{inline(p.slice(2, -2))}</strong>
    if (p.startsWith('==') && p.endsWith('==') && p.length > 4) return <mark key={i}>{inline(p.slice(2, -2))}</mark>
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={i} className="text-zinc-500">{inline(p.slice(1, -1))}</em>
    return <Fragment key={i}>{p}</Fragment>
  })
}

function Table({ lines }: { lines: string[] }) {
  const rows = lines
    .filter((l) => !/^\|\s*:?-{2,}/.test(l.trim()))
    .map((l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()))
  const [head, ...body] = rows
  return (
    <div className="my-3 overflow-x-auto nb-sm">
      <table className="w-full text-sm">
        <thead className="bg-zinc-50 text-zinc-600">
          <tr>{head.map((h, i) => <th key={i} className="px-3 py-2 text-left font-medium">{inline(h)}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i} className="border-t border-zinc-100">
              {r.map((c, j) => <td key={j} className={`px-3 py-2 align-top ${j === 0 ? 'font-medium text-zinc-700' : ''}`}>{inline(c)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Block-level renderer for the light markup used in the content files. */
export const Rich = memo(function Rich({ text, className = '' }: { text: string; className?: string }) {
  // keep $$…$$ blocks together even if they contain blank lines
  const blocks: string[] = []
  let buf: string[] = []
  let inMath = false
  for (const line of text.split('\n')) {
    const count = (line.match(/\$\$/g) ?? []).length
    if (!inMath && line.trim() === '') {
      if (buf.length) blocks.push(buf.join('\n'))
      buf = []
      continue
    }
    buf.push(line)
    if (count % 2 === 1) inMath = !inMath
  }
  if (buf.length) blocks.push(buf.join('\n'))

  return (
    <div className={`space-y-2.5 leading-relaxed ${className}`}>
      {blocks.map((b, i) => {
        const lines = b.split('\n')
        if (lines.every((l) => l.trim().startsWith('|'))) return <Table key={i} lines={lines} />
        if (lines.every((l) => /^\s*- /.test(l))) {
          return (
            <ul key={i} className="space-y-1.5 pl-1">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-2">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                  <span>{inline(l.replace(/^\s*- /, ''))}</span>
                </li>
              ))}
            </ul>
          )
        }
        if (lines.every((l) => /^\s*\d+\. /.test(l))) {
          return (
            <ol key={i} className="space-y-1.5">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-[11px] font-semibold text-accent-700">{j + 1}</span>
                  <span>{inline(l.replace(/^\s*\d+\. /, ''))}</span>
                </li>
              ))}
            </ol>
          )
        }
        // mixed block: text lines possibly followed by a table
        const tableStart = lines.findIndex((l) => l.trim().startsWith('|'))
        if (tableStart > 0) {
          return (
            <div key={i}>
              <p>{inline(lines.slice(0, tableStart).join(' '))}</p>
              <Table lines={lines.slice(tableStart)} />
            </div>
          )
        }
        return <p key={i}>{inline(lines.join('\n'))}</p>
      })}
    </div>
  )
})
