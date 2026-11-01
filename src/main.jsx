import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
// Hydrate only when the host served the HTML prerendered for this exact route.
const path = location.pathname.replace(/\/+$/, '') || '/'
if (root.firstElementChild && root.dataset.route === path) hydrateRoot(root, tree)
else createRoot(root).render(tree)
