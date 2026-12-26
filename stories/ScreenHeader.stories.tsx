import type { Meta, StoryObj } from '@storybook/react-vite'
import { EchoFigure, Leader } from '../components/Marks'
import { useMotionPaused } from '../components/PauseButton'
import { ScreenHeader } from '../components/ScreenHeader'

/** A stand-in for the live image of the app, which is drawn with WebGL. */
function Dots() {
  const paused = useMotionPaused()
  return <div className={paused ? 'dots is-paused' : 'dots'} aria-hidden />
}

const meta = {
  title: 'Components/Screen header',
  component: ScreenHeader,
  parameters: { layout: 'fullscreen' },
  args: { title: 'The Archive', kicker: 'Every edition', symbol: 'moon', figure: 'ziggurat', image: <Dots /> },
} satisfies Meta<typeof ScreenHeader>
export default meta
type Story = StoryObj<typeof meta>

/** With big numbers in the column. */
export const WithFigures: Story = { args: { aside: <EchoFigure value="27" label="Editions" /> } }

/** With facts at the end of their line. */
export const WithFacts: Story = {
  args: {
    title: 'Edition 2027',
    kicker: 'Still to come',
    symbol: 'crosses',
    figure: 'ring',
    aside: <div style={{ display: 'grid', gap: 12 }}><Leader>April 15-18</Leader><Leader>Main hall</Leader></div>,
  },
}

/** The headline shrinks until its longest word fits. */
export const LongWord: Story = { args: { title: 'Uncharacteristically quiet', symbol: 'eye', figure: 'wave' } }
