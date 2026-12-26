import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Button } from '../components/Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Save changes', onClick: fn() },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

/** The main action. One per view. Under the cursor it takes the print red. */
export const Primary: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Save changes' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

/** Supporting actions, or the second button of a pair. */
export const Secondary: Story = { args: { variant: 'secondary', children: 'Contact us' } }

/** Actions that shouldn't compete. */
export const Tertiary: Story = { args: { variant: 'tertiary', children: 'Skip for now' } }

/** 40px, for table toolbars. */
export const Small: Story = { args: { variant: 'secondary', size: 'small', children: 'Add filter' } }

export const Disabled: Story = { args: { disabled: true } }

/** Disabled, with the label changed. It must always come back, also when the request fails. */
export const Busy: Story = {
  args: { busyLabel: 'Saving…' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button', { name: 'Saving…' })).toBeDisabled()
  },
}
