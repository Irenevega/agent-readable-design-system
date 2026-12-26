import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'
import { expect, fn, userEvent, within } from 'storybook/test'
import { FilterChip } from '../components/FilterChip'

const meta = {
  title: 'Components/Filter chip',
  component: FilterChip,
  args: { label: 'Friday 16' },
} satisfies Meta<typeof FilterChip>
export default meta
type Story = StoryObj<typeof meta>

/** Off: an outline. Clicking it puts the filter on. */
export const Off: Story = { args: { onClick: fn() } }

/** On: solid light, with a cross that names what it removes. */
export const On: Story = {
  args: { active: true, onRemove: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Remove Friday 16 filter' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
  },
}

/** On, and part of a set where one is always on: there is nothing to remove. */
export const AllDays: Story = { args: { label: 'All days', active: true, onClick: fn() } }

/** The door to more filters. */
export const AddFilter: Story = { args: { label: 'Add filter', leading: <Plus size={16} aria-hidden />, onClick: fn() } }
