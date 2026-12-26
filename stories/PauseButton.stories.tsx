import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { PauseButton, setMotionPaused } from '../components/PauseButton'

const meta = {
  title: 'Components/Pause button',
  component: PauseButton,
  beforeEach: () => setMotionPaused(false),
} satisfies Meta<typeof PauseButton>
export default meta
type Story = StoryObj<typeof meta>

/** Pressing it changes every moving image in the product, not only this one. */
export const WithText: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Pause motion' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Play motion' }))
    await expect(canvas.getByRole('button', { name: 'Pause motion' })).toBeVisible()
  },
}

/** On top of the image it stops. */
export const Compact: Story = { args: { compact: true } }
