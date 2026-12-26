import type { Meta, StoryObj } from '@storybook/react-vite'
import { Symbol, SYMBOLS } from '../components/Symbol'

const meta = {
  title: 'Foundations/Symbol',
  component: Symbol,
  args: { name: 'crosses', size: 128 },
} satisfies Meta<typeof Symbol>
export default meta
type Story = StoryObj<typeof meta>

export const One: Story = {}

/** All of them, to choose from. On a screen there is only one. */
export const All: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40 }}>
      {SYMBOLS.map((name) => (
        <div key={name} style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
          <Symbol name={name} size={96} />
          <span className="label">{name}</span>
        </div>
      ))}
    </div>
  ),
}
