import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '../components/Button'
import { Dialog } from '../components/Dialog'

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: { docs: { story: { inline: false, height: 480 } } },
  args: { title: 'Keep your picks', onClose: () => {}, children: null },
  render: function Window(args) {
    const [open, setOpen] = useState(true)
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>Open the dialog</Button>
        {open && (
          <Dialog {...args} onClose={() => setOpen(false)}>
            <p>You are on a guest account. Create one and what you have sorted goes with you.</p>
            <Button fullWidth data-autofocus>Create account</Button>
          </Dialog>
        )}
      </>
    )
  },
} satisfies Meta<typeof Dialog>
export default meta
type Story = StoryObj<typeof meta>

/** The most useful element gets the focus first. */
export const Default: Story = {
  play: async () => {
    const page = within(document.body)
    await expect(page.getByRole('button', { name: 'Create account' })).toHaveFocus()
    await userEvent.tab()
    await expect(page.getByRole('button', { name: 'Close' })).toHaveFocus()
    await userEvent.tab()
    await expect(page.getByRole('button', { name: 'Create account' })).toHaveFocus()
  },
}

/** A title that takes several lines never goes under the cross. */
export const LongTitle: Story = { args: { title: 'You have sorted forty bands and none of them is saved yet' } }
