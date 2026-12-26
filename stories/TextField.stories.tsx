import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { TextField } from '../components/TextField'

const meta = {
  title: 'Components/Text field',
  component: TextField,
  args: { label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'your.email@domain.com' },
  decorators: [(Story) => <div style={{ maxWidth: 400 }}><Story /></div>],
} satisfies Meta<typeof TextField>
export default meta
type Story = StoryObj<typeof meta>

/** The label is linked to the field: clicking it moves the focus. */
export const Enabled: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('Email'))
    await expect(canvas.getByLabelText('Email')).toHaveFocus()
  },
}

/** Colour is never the only signal: the message carries its icon and is linked to the field. */
export const WithError: Story = {
  args: { label: 'Repeat password', type: 'password', autoComplete: 'new-password', defaultValue: 'something', placeholder: undefined, error: "The passwords don't match." },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByLabelText('Repeat password')
    await expect(field).toBeInvalid()
    await expect(field).toHaveAccessibleDescription("The passwords don't match.")
  },
}

export const Success: Story = { args: { defaultValue: 'someone@example.com', success: true } }

export const Disabled: Story = { args: { defaultValue: 'someone@example.com', disabled: true } }

/** Data, not a control. It doesn't react to the cursor, but the keyboard can reach it to copy the text. */
export const ReadOnly: Story = { args: { defaultValue: 'someone@example.com', readOnly: true } }
