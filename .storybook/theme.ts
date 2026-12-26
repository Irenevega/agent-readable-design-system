// The Storybook interface can't read CSS variables, so it takes the values
// straight from the tokens.
import { create } from 'storybook/theming'
import { flatten, resolve } from '../scripts/lib/flatten.js'
import json from '../tokens/tokens.json'

const tokens = new Map(flatten(json).map((token: { path: string }) => [token.path, token]))
const t = (path: string) => String(resolve(tokens, `semantic.${path}`))

export const theme = create({
  base: 'dark',
  brandTitle: 'The Planner design system',
  appBg: t('surface.page'),
  appContentBg: t('surface.page'),
  appPreviewBg: t('surface.page'),
  barBg: t('surface.raised'),
  textColor: t('text.default'),
  colorSecondary: t('accent.default'),
  appBorderRadius: 0,
  inputBorderRadius: 0,
  fontBase: '"Archivo Variable", system-ui, sans-serif',
  fontCode: '"Chivo Mono", ui-monospace, monospace',
})
