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

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/projects', element: <AllProjects /> }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
