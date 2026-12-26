import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
import { BandSearch, type SearchResult } from '../components/BandSearch'
import { Button } from '../components/Button'

const ALL: SearchResult[] = [
  { id: 'moth-parliament', name: 'Moth Parliament', facts: 'Netherlands · Doom metal · 3 editions', years: [2027, 2022, 2017] },
  { id: 'mother-tallow', name: 'Mother Tallow', facts: 'Sweden · Dark folk · 1 edition', years: [2019] },
]

const meta = {
  title: 'Components/Band search',
  component: BandSearch,
  parameters: { docs: { story: { inline: false, height: 480 } } },
  args: { query: '', results: [], onQuery: () => {}, onPick: fn(), onClose: () => {} },
  render: function Screen(args) {
    const [query, setQuery] = useState(args.query)
    const [open, setOpen] = useState(true)
    const results = ALL.filter((band) => band.name.toLowerCase().includes(query.trim().toLowerCase()))
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>Search bands</Button>
        {open && <BandSearch {...args} query={query} onQuery={setQuery} results={results} onClose={() => setOpen(false)} />}
      </>
    )
  },
} satisfies Meta<typeof BandSearch>
export default meta
type Story = StoryObj<typeof meta>

/** Before the second letter there is nothing to show. The field already has the focus. */
export const Empty: Story = {
  play: async () => {
    await expect(within(document.body).getByRole('combobox')).toHaveFocus()
  },
}

/** One option per year. Arrows mark it, Enter opens it. */
export const WithResults: Story = {
  args: { query: 'moth' },
  play: async ({ args }) => {
    const page = within(document.body)
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await expect(page.getByRole('option', { name: '2022' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(args.onPick).toHaveBeenCalledWith('moth-parliament', 2022)
  },
}

/** It repeats what was typed, so a typo is easy to see. */
export const NoMatch: Story = {
  args: { query: 'mooth' },
  play: async () => {
    await expect(within(document.body).getByRole('status')).toHaveTextContent('No bands match “mooth”.')
  },
}
