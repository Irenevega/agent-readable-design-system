import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { RelatedBands } from '../components/RelatedBands'

const meta = {
  title: 'Components/Related bands',
  component: RelatedBands,
  args: {
    bands: [
      { id: 'kiln-daughters', name: 'Kiln Daughters', year: 2024, sharedGenre: 'Dark folk' },
      { id: 'pale-abacus', name: 'Pale Abacus', year: 2019, sharedGenre: 'Drone' },
      { id: 'salt-cellar-oracle', name: 'Salt Cellar Oracle', year: 2016, sharedGenre: 'Doom metal' },
    ],
    onOpen: fn(),
  },
} satisfies Meta<typeof RelatedBands>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /Kiln Daughters/ }))
    await expect(args.onOpen).toHaveBeenCalledWith('kiln-daughters')
  },
}

/** They got here from another band, so there is a way back. */
export const WithTrail: Story = { args: { previous: 'Moth Parliament', onBack: fn() } }

/** Nothing is drawn: an empty list of related bands helps nobody. */
export const None: Story = {
  args: { bands: [] },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('section')).toBeNull()
  },
}
