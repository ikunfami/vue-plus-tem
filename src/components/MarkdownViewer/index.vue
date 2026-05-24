<template>
  <div class="markdown-viewer">
    <div class="markdown-body" v-html="renderedHtml" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  source: string
}>()

/**
 * 简易 Markdown 转 HTML
 * 支持：标题、表格、代码块、粗体、行内代码、分隔线、列表
 */
function markdownToHtml(md: string): string {
  let html = md

  // 先保护代码块
  const codeBlocks: string[] = []
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_match, lang, code) => {
    const idx = codeBlocks.length
    const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    codeBlocks.push(
      `<pre class="code-block"><code class="language-${lang || 'text'}">${escaped}</code></pre>`
    )
    return `<!--CODEBLOCK${idx}-->`
  })

  // 行内代码
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')

  // 粗体
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')

  // 分隔线
  html = html.replace(/^---+$/gm, '<hr />')

  // 标题
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>')
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>')
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>')

  // 表格
  const lines = html.split('\n')
  const outLines: string[] = []
  let inTable = false
  let tableRows: string[] = []

  const flushTable = () => {
    if (tableRows.length < 2) return
    const dataRows = tableRows.filter((r) => !/^\s*\|[-\s:|]+\|\s*$/.test(r))
    if (dataRows.length === 0) return
    let tableHtml = '<table class="md-table"><thead><tr>'
    const headers = dataRows[0]
      .split('|')
      .map((c) => c.trim())
      .filter(Boolean)
    headers.forEach((h) => {
      tableHtml += `<th>${h}</th>`
    })
    tableHtml += '</tr></thead><tbody>'
    for (let i = 1; i < dataRows.length; i++) {
      const cells = dataRows[i]
        .split('|')
        .map((c) => c.trim())
        .filter(Boolean)
      tableHtml += '<tr>'
      cells.forEach((c) => {
        tableHtml += `<td>${c}</td>`
      })
      tableHtml += '</tr>'
    }
    tableHtml += '</tbody></table>'
    outLines.push(tableHtml)
  }

  lines.forEach((line) => {
    if (/^\s*\|/.test(line)) {
      if (!inTable) inTable = true
      tableRows.push(line)
    } else {
      if (inTable) {
        flushTable()
        tableRows = []
        inTable = false
      }
      outLines.push(line)
    }
  })
  if (inTable) flushTable()

  html = outLines.join('\n')

  // 段落
  html = html.replace(/\n\n+/g, '\n\n')
  const blocks = html.split('\n\n')
  html = blocks
    .map((block) => {
      const trimmed = block.trim()
      if (!trimmed) return ''
      if (
        trimmed.startsWith('<h') ||
        trimmed.startsWith('<pre') ||
        trimmed.startsWith('<table') ||
        trimmed.startsWith('<hr') ||
        trimmed.startsWith('<ul') ||
        trimmed.startsWith('<ol') ||
        trimmed.startsWith('<!--CODEBLOCK')
      ) {
        return trimmed
      }
      if (trimmed.startsWith('- ')) {
        const items = trimmed.split('\n').map((l) => l.replace(/^- /, '').trim())
        return '<ul>' + items.map((i) => `<li>${i}</li>`).join('') + '</ul>'
      }
      return `<p>${trimmed.replace(/\n/g, '<br />')}</p>`
    })
    .join('\n')

  // 还原代码块
  html = html.replace(/<!--CODEBLOCK(\d+)-->/g, (_match, idx) => codeBlocks[+idx])

  return html
}

const renderedHtml = computed(() => markdownToHtml(props.source))
</script>

<style scoped lang="scss">
.markdown-viewer {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 0 32px;
}

.markdown-body {
  color: var(--text);
  line-height: 1.7;

  :deep(h1) {
    font-size: 28px;
    font-weight: 600;
    color: var(--text-h);
    margin: 0 0 24px;
    padding-bottom: 12px;
    border-bottom: 2px solid var(--accent);
  }

  :deep(h2) {
    font-size: 20px;
    font-weight: 600;
    color: var(--text-h);
    margin: 32px 0 16px;
    padding-left: 10px;
    border-left: 3px solid var(--accent);
  }

  :deep(h3) {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-h);
    margin: 24px 0 12px;
  }

  :deep(p) {
    margin: 0 0 12px;
  }

  :deep(hr) {
    border: none;
    border-top: 1px solid var(--border);
    margin: 24px 0;
  }

  :deep(ul) {
    margin: 0 0 16px;
    padding-left: 20px;
  }

  :deep(li) {
    margin-bottom: 6px;
  }

  :deep(.code-block) {
    background: var(--code-bg, #f4f3ec);
    color: var(--text-h);
    padding: 16px 20px;
    border-radius: 8px;
    overflow-x: auto;
    font-family: var(--mono, 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace);
    font-size: 13px;
    line-height: 1.6;
    margin: 12px 0;
    border: 1px solid var(--border);
  }

  :deep(.code-block code) {
    color: var(--text-h);
  }

  :deep(.inline-code) {
    background: color-mix(in srgb, var(--accent) 8%, transparent);
    color: var(--accent);
    padding: 2px 6px;
    border-radius: 4px;
    font-family: var(--mono, 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace);
    font-size: 0.9em;
  }

  :deep(.md-table) {
    width: 100%;
    border-collapse: collapse;
    margin: 16px 0;
    font-size: 14px;

    th,
    td {
      border: 1px solid var(--border);
      padding: 10px 14px;
      text-align: left;
    }

    th {
      background: color-mix(in srgb, var(--accent) 6%, var(--panel-bg));
      font-weight: 600;
      color: var(--text-h);
    }

    tr:nth-child(even) {
      background: color-mix(in srgb, var(--accent) 2%, var(--panel-bg));
    }
  }
}

@media (max-width: 768px) {
  .markdown-viewer {
    padding: 0 16px 24px;
  }
}
</style>
