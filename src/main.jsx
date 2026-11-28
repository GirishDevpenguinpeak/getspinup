import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'

import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/sections.css'
import './styles/case-studies.css'
import './styles/growth.css'
import './styles/motion.css'

// Keep the animated experience on by default, including preview/headless
// browsers that report prefers-reduced-motion. Use ?motion=off to opt out.
const motionOff = new URLSearchParams(window.location.search).get('motion') === 'off'
if (!motionOff) document.documentElement.classList.add('motion-on')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
