import type { Preview } from '@storybook/react-vite'
import '../components/index.css'
import '../stories/stories.css'
import { theme } from './theme'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    // A failing accessibility rule fails the test, it doesn't just warn.
    a11y: { test: 'error' },
    backgrounds: { disabled: true },
    controls: { expanded: true },
    docs: { theme },
    options: { storySort: { order: ['Introduction', 'Foundations', ['Colour'], 'Components', ['Button', 'Text field', 'Alert', 'Tag', 'Attended toggle']] } },
  },
}

export default preview
