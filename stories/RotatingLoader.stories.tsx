import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { RotatingLoader } from '../components/RotatingLoader'

const meta = {
  title: 'Components/Rotating loader',
  component: RotatingLoader,
} satisfies Meta<typeof RotatingLoader>
export default meta
type Story = StoryObj<typeof meta>

/** The announcement doesn't change with the phrase. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('status')).toHaveTextContent('Loading…')
  },
}
