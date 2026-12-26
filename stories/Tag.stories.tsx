import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from '../components/Tag'

const meta = {
  title: 'Components/Tag',
  component: Tag,
} satisfies Meta<typeof Tag>
export default meta
type Story = StoryObj<typeof meta>

/** Genre, day, country. A thin outline, so ten in a row don't shout. */
export const Data: Story = { args: { children: 'Doom metal' } }

/** Something current or still to come. */
export const Solid: Story = { args: { tone: 'solid', children: 'Going' } }

/** A yes about the past. There is no tag for the "no": with 27 editions it would weigh too much. */
export const Positive: Story = { args: { tone: 'positive', children: 'Attended' } }
