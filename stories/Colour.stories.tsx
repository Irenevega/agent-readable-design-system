import type { Meta, StoryObj } from '@storybook/react-vite'
import { flatten, resolve } from '../scripts/lib/flatten.js'
import json from '../tokens/tokens.json'

type Token = { path: string; value: unknown; description?: string; cssVar?: string }
const tokens = new Map((flatten(json) as Token[]).map((token) => [token.path, token]))
const colours = [...tokens.values()].filter(
  ({ path }) => path.startsWith('semantic.') && /^(#|rgba?\(|color-mix)/.test(String(resolve(tokens, path))),
)
const groups = Object.groupBy(colours, ({ path }) => path.split('.')[1])

/** Every semantic colour with what it is for, read from `tokens.json`. */
const meta = { title: 'Foundations/Colour' } satisfies Meta
export default meta

export const Semantic: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gap: 40, padding: 24, fontSize: 14, lineHeight: '20px' }}>
      {Object.entries(groups).map(([name, items]) => (
        <section key={name}>
          <h2 style={{ margin: '0 0 12px', fontSize: 22, fontWeight: 750, fontStretch: '112%', textTransform: 'uppercase' }}>{name}</h2>
          <div style={{ display: 'grid', gap: 8 }}>
            {items!.map(({ path, description, cssVar }) => (
              <div key={path} style={{ display: 'grid', gridTemplateColumns: '48px minmax(0, 1fr)', gap: 16, alignItems: 'center' }}>
                <span style={{ height: 48, border: '1px solid var(--border-default)', background: `var(${cssVar})` }} />
                <div>
                  <code style={{ fontFamily: 'var(--mn-font-mono)' }}>{path.replace('semantic.', '')}</code>
                  <div style={{ color: 'var(--text-soft)' }}>{description}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}
