import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '../components/Button'
import { SidePanel } from '../components/SidePanel'
import { Tag } from '../components/Tag'

const meta = {
  title: 'Components/Side panel',
  component: SidePanel,
  parameters: { docs: { story: { inline: false, height: 480 } } },
  args: { label: 'Moth Parliament', onClose: () => {}, children: null },
  render: function Panel(args) {
    const [open, setOpen] = useState(true)
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>Open the panel</Button>
        {open && (
          <SidePanel {...args} onClose={() => setOpen(false)}>
            <h2>{args.label}</h2>
            <p><Tag>Doom metal</Tag></p>
            <Button variant="secondary">See similar bands</Button>
          </SidePanel>
        )}
      </>
    )
  },
} satisfies Meta<typeof SidePanel>
export default meta
type Story = StoryObj<typeof meta>

/** 834px at most, for a band. Focus stays inside and goes back to the button that opened it. */
export const Wide: Story = {
  play: async () => {
    const page = within(document.body)
    await userEvent.keyboard('{Escape}')
    const opener = page.getByRole('button', { name: 'Open the panel' })
    await userEvent.click(opener)
    const panel = page.getByRole('dialog', { name: 'Moth Parliament' })
    await expect(panel).toHaveFocus()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await expect(page.getByRole('button', { name: 'Close panel' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(page.queryByRole('dialog')).toBeNull()
    await expect(opener).toHaveFocus()
    await userEvent.click(opener)
  },
}

/** 511px, for the account. */
export const Narrow: Story = { args: { width: 'narrow', label: 'My account' } }
