import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
import { DataTable, type Sort } from '../components/DataTable'
import { BANDS, DIFFICULT } from './bands'

const meta = {
  title: 'Components/Data table',
  component: DataTable,
  args: { label: 'Lineup', bands: BANDS, sort: null, onSort: () => {}, onClassify: () => {}, onOpen: fn() },
  render: function Table(args) {
    const [bands, setBands] = useState(args.bands)
    const [sort, setSort] = useState<Sort>(args.sort)
    const sorted = sort
      ? [...bands].sort((a, b) => (sort.direction === 'asc' ? 1 : -1) * String(a[sort.key] ?? '~').localeCompare(String(b[sort.key] ?? '~')))
      : bands
    return <DataTable {...args} bands={sorted} sort={sort} onSort={setSort} onClassify={(id, category) => setBands((all) => all.map((b) => (b.id === id ? { ...b, category } : b)))} />
  },
} satisfies Meta<typeof DataTable>
export default meta
type Story = StoryObj<typeof meta>

/** The last row is a band nobody has checked yet: dashes, not guesses. */
export const WithData: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const [table] = canvas.queryAllByRole('table')
    if (table) {
      const header = canvas.getByRole('columnheader', { name: 'Band' })
      const sort = within(header).getByRole('button')
      for (const order of ['ascending', 'descending', 'none']) {
        await userEvent.click(sort)
        await expect(header).toHaveAttribute('aria-sort', order)
      }
    }
    await userEvent.click(canvas.getByRole('button', { name: 'Moth Parliament' }))
    await expect(args.onOpen).toHaveBeenCalledWith('moth-parliament')
  },
}

/** Below 768px: a card per band, nothing scrolls sideways. */
export const Phone: Story = { globals: { viewport: { value: 'mobile1' } } }

/** A name of three lines and a word with no spaces. */
export const DifficultContent: Story = { args: { bands: DIFFICULT } }

export const Loading: Story = { args: { status: 'loading' } }

/** It says what happened and offers the way out. */
export const Failed: Story = {
  args: { status: 'error', onRetry: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Try again' }))
    await expect(args.onRetry).toHaveBeenCalledOnce()
  },
}

export const Empty: Story = { args: { bands: [] } }
