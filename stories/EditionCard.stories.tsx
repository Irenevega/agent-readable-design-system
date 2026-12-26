import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { EditionCard } from '../components/EditionCard'

// Drawn for this page. The real posters belong to their artists.
const POSTER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%23d9b26b' d='M0 0h100v100H0z'/%3E%3Cpath fill='%239a4736' d='M0 100 38 34l22 38 14-24 26 52z'/%3E%3Ccircle cx='72' cy='24' r='9' fill='%23f2ede6'/%3E%3C/svg%3E"

const meta = {
  title: 'Components/Edition card',
  component: EditionCard,
  args: { year: 2019, bands: 88, poster: POSTER, href: '/archive/2019' },
  decorators: [(Story) => <div style={{ maxWidth: 240 }}><Story /></div>],
} satisfies Meta<typeof EditionCard>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Attended: Story = { args: { attended: true } }

/** Still to come: the tag has no colour. */
export const Going: Story = { args: { year: 2027, bands: 52, attended: true, upcoming: true, href: '/archive/2027' } }

/** The poster didn't load. A symbol takes its place. */
export const PosterFailed: Story = {
  args: { poster: '/there-is-nothing-here.jpg' },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('img')?.scrollIntoView()
    await waitFor(() => expect(canvasElement.querySelector('.symbol')).not.toBeNull())
  },
}

/** Nobody has counted it. */
export const UnknownCount: Story = { args: { year: 2000, bands: null, poster: undefined, href: '/archive/2000' } }
