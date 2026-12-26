import type { Meta, StoryObj } from '@storybook/react-vite'
import { Braille, Crosshair, EchoFigure, Leader } from '../components/Marks'

/** Printer's marks. Decorative: what they mean is always written next to them. */
const meta = { title: 'Foundations/Marks' } satisfies Meta
export default meta

/** A fact at the end of its line. */
export const Facts: StoryObj = { render: () => <div style={{ maxWidth: 340 }}><Leader>April 15-18</Leader></div> }

/** The one big number of a screen, sinking like an echo. */
export const Number: StoryObj = { render: () => <EchoFigure value="27" label="Editions" /> }

/** The headline, written again in real braille. */
export const Headline: StoryObj = { render: () => <Braille text="The Archive" /> }

/** A registration mark. */
export const Registration: StoryObj = { render: () => <Crosshair size={32} /> }
