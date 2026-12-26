import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Avatar } from '../components/Avatar'

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
} satisfies Meta<typeof Avatar>
export default meta
type Story = StoryObj<typeof meta>

export const Initials: Story = { args: { name: 'Ada Vale' } }

/** Two initials at most, however long the name is. */
export const LongName: Story = { args: { name: 'Ada María de la Vale Montenegro' } }

/** No account, no name. */
export const Guest: Story = {}

/** Cropped to the centre. */
export const Photo: Story = {
  args: { name: 'Ada Vale', photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 80'%3E%3Cpath fill='%23807c76' d='M0 0h120v80H0z'/%3E%3Ccircle cx='60' cy='34' r='16' fill='%23c6c2bb'/%3E%3Cpath fill='%23c6c2bb' d='M28 80a32 28 0 0 1 64 0z'/%3E%3C/svg%3E" },
}

/** In the header it opens the account. */
export const AsButton: Story = {
  args: { name: 'Ada Vale', size: 'small', onClick: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Ada Vale, AV, my account' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}
