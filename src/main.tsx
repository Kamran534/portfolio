import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/portfolio.css'
import './styles/footer.css'
import './styles/projects.css'
import './styles/experience.css'
import './styles/skills.css'
import './styles/contact.css'
import './styles/chat.css'
import App, { AllProjects } from './App.tsx'
import myPic from './assets/profile/portrait.jpg'

function setCircularFavicon(src: string) {
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.onload = () => {
    const size = 64
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, size, size)
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    ctx.closePath()
    ctx.save()
    ctx.clip()
    // cover fill
    const ratio = Math.max(size / image.width, size / image.height)
    const nw = image.width * ratio
    const nh = image.height * ratio
    const nx = (size - nw) / 2
    const ny = (size - nh) / 2
    ctx.drawImage(image, nx, ny, nw, nh)
    ctx.restore()

    const link = document.querySelector<HTMLLinkElement>('link#dynamic-favicon')
    if (link) {
      link.href = canvas.toDataURL('image/png')
      link.type = 'image/png'
      link.rel = 'icon'
    }
  }
  image.src = src
}

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/projects', element: <AllProjects /> }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

// Set circular favicon using bundled image so it works in dev and prod
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  try {
    setCircularFavicon(myPic)
  } catch {
    // noop
  }
}
