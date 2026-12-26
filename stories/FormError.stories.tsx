import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormError } from '../components/FormError'

const meta = {
  title: 'Components/Form error',
  component: FormError,
} satisfies Meta<typeof FormError>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { message: "The passwords don't match." } }

/** It wraps, with the icon next to the first line of the block. */
export const Long: Story = {
  args: { message: 'We couldn’t save your changes because the connection dropped. Everything you wrote is still here: try again in a moment.' },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
}
