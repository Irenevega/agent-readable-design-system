import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { CategoryDropdown } from '../components/CategoryDropdown'

const meta = {
  title: 'Components/Category dropdown',
  component: CategoryDropdown,
  args: { value: null, onChange: () => {}, bandName: 'Moth Parliament' },
  render: function Dropdown(args) {
    const [value, setValue] = useState(args.value)
    return <CategoryDropdown {...args} value={value} onChange={setValue} />
  },
} satisfies Meta<typeof CategoryDropdown>
export default meta
type Story = StoryObj<typeof meta>

/** Unclassified. The whole task can be done with the keyboard, and focus comes back to the button. */
export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Category for Moth Parliament: Select' })
    const page = within(document.body)
    button.focus()
    await userEvent.keyboard('{Enter}')
    await expect(await page.findByRole('option', { name: 'Unclassified' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(page.getByRole('option', { name: 'Sacred' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(button).toHaveAccessibleName('Category for Moth Parliament: Sacred')
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(await page.findByRole('option', { name: 'Sacred' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}{End}{Enter}')
    await expect(button).toHaveAccessibleName('Category for Moth Parliament: Select')
  },
}

/** Changes your life. */
export const Sacred: Story = { args: { value: 'sacred' } }

/** You are going. */
export const WorthIt: Story = { args: { value: 'worth-it' } }

/** If nothing clashes. */
export const Maybe: Story = { args: { value: 'maybe' } }

/** Not for you. */
export const Nope: Story = { args: { value: 'nope' } }

export const Open: Story = {
  args: { value: 'maybe' },
  parameters: { docs: { story: { inline: false, height: 320 } } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    await expect(await within(document.body).findByRole('listbox')).toBeVisible()
  },
}
