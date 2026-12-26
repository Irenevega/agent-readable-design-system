import type { Meta, StoryObj } from '@storybook/react-vite'
import { Figure, FIGURES } from '../components/Figure'

const meta = {
  title: 'Foundations/Figure',
  component: Figure,
  args: { name: 'globe', size: 128 },
} satisfies Meta<typeof Figure>
export default meta
type Story = StoryObj<typeof meta>

export const One: Story = {}

/** All of them, to choose from. On a screen there is only one. */
export const All: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40 }}>
      {FIGURES.map((name) => (
        <div key={name} style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
          <Figure name={name} size={96} />
          <span className="label">{name}</span>
        </div>
      ))}
    </div>
  ),
}
