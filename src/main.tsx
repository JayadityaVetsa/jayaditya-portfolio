import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { inject } from '@vercel/analytics'

const root = document.getElementById('root')!
const site = <StrictMode><App /></StrictMode>

if (root.hasChildNodes()) {
  hydrateRoot(root, site)
} else {
  createRoot(root).render(site)
}

if (import.meta.env.PROD) inject()
