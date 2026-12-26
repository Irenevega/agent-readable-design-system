import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Alert, InlineAlert } from '../components/Alert'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  subcomponents: { InlineAlert },
  args: { title: 'You are using a guest account' },
} satisfies Meta<typeof Alert>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'What you save stays in this browser until you create an account.' } }

/** The title names the fact. If that is enough, stop there. */
export const TitleOnly: Story = {}

const dismiss = fn()
/** One sentence, an action inside the text and a close button. */
export const Inline: Story = {
  render: () => (
    <InlineAlert actionLabel="See similar bands" onAction={fn()} onDismiss={dismiss}>
      This band isn’t on the next edition.
    </InlineAlert>
  ),
  play: async ({ canvasElement }) => {
    dismiss.mockClear()
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Dismiss' }))
    await expect(dismiss).toHaveBeenCalledOnce()
  },
}

/** An action that leads nowhere is left out. */
export const InlineWithoutAction: Story = {
  render: () => <InlineAlert onDismiss={fn()}>This band isn’t on the next edition.</InlineAlert>,
}
