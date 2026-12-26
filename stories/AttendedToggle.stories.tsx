import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { AttendedToggle } from '../components/AttendedToggle'

const meta = {
  title: 'Components/Attended toggle',
  component: AttendedToggle,
  args: { attended: true, onChange: () => {} },
  decorators: [(Story) => <div style={{ maxWidth: 340 }}><Story /></div>],
  render: function Toggle(args) {
    const [attended, setAttended] = useState(args.attended)
    return <AttendedToggle {...args} attended={attended} onChange={setAttended} />
  },
} satisfies Meta<typeof AttendedToggle>
export default meta
type Story = StoryObj<typeof meta>

/** Still to come: an intention, so there is no colour. */
export const Going: Story = {
  args: { upcoming: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('radio', { name: 'Not going' }))
    await expect(canvas.getByRole('radio', { name: 'Not going' })).toBeChecked()
    await expect(canvas.getByRole('radio', { name: 'Going' })).not.toBeChecked()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('radio', { name: 'Going' })).toBeChecked()
    await expect(canvas.getByRole('radio', { name: 'Going' })).toHaveFocus()
  },
}

/** Dark with a light border. */
export const NotGoing: Story = { args: { upcoming: true, attended: false } }

/** Already happened: a memory, in colour. */
export const Attended: Story = {}

export const Unattended: Story = { args: { attended: false } }

/** While the answer loads, neither is marked. */
export const Loading: Story = {
  args: { attended: undefined },
  play: async ({ canvasElement }) => {
    for (const radio of within(canvasElement).getAllByRole('radio')) await expect(radio).not.toBeChecked()
  },
}
