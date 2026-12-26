import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { Checkbox } from '../components/Checkbox'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { checked: false, onChange: () => {}, children: 'Hide Nopes' },
  render: function Box(args) {
    const [checked, setChecked] = useState(args.checked)
    return <Checkbox {...args} checked={checked} onChange={setChecked} />
  },
} satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>

/** How it always starts. The label can be clicked too, and the space bar works. */
export const Off: Story = {
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByRole('checkbox', { name: 'Hide Nopes' })
    await userEvent.click(box)
    await expect(box).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(box).not.toBeChecked()
  },
}

/** Crossed, not ticked. */
export const On: Story = { args: { checked: true } }

export const Disabled: Story = { args: { disabled: true } }
