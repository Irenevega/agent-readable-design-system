import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flag } from '../components/Flag'

const meta = {
  title: 'Components/Flag',
  component: Flag,
} satisfies Meta<typeof Flag>
export default meta
type Story = StoryObj<typeof meta>

export const OneCountry: Story = { args: { country: 'NL' } }

/** Long names that everybody shortens are shortened. */
export const Shortened: Story = { args: { country: 'US' } }

/** No visible name, because no single one would be right. Screen readers hear both. */
export const SeveralCountries: Story = { args: { country: 'NL/BE' } }

/** On a phone card. The name is still there for screen readers. */
export const Compact: Story = { args: { country: 'JP', compact: true } }

/** Nobody has checked it: a dash, never a guess. */
export const Unknown: Story = { args: { country: null } }
