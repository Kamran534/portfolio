import deepfakeImg from '../assets/projects/deepfake detection system.png'
import weatherAppImg from '../assets/projects/weather app.png'
import socialDashboardImg from '../assets/projects/social media dashboard.png'
import taskManagerImg from '../assets/projects/task manager app.png'
import ecommerceImg from '../assets/projects/ecommerce.png'

export type Project = {
  id: string
  title: string
  category: string
  image: string
  description?: string
  tags?: string[]
  liveUrl?: string
  codeUrl?: string
}

export const projects: Project[] = [
  {
    id: 'p0',
    title: 'AI Powered Deepfake Detection System',
    category: 'AI / Computer Vision',
    image: deepfakeImg,
    description:
      'End-to-end system to detect manipulated audio/video using CNN-based spatial cues and spectrogram analysis for audio. Includes model training, inference API, and web dashboard.',
    tags: ['PyTorch', 'TensorFlow', 'OpenCV', 'Spectrograms', 'RestAPI', 'React'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p1',
    title: 'Weather App',
    category: 'Web App / UI',
    image: weatherAppImg,
    description:
      'Real-time forecasts dashboard with hourly and 7-day outlook, animated weather states, and location search. Built for clarity and quick scanning on desktop and mobile.',
    tags: ['React', 'TypeScript', 'REST API', 'Charts', 'Responsive UI'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p2',
    title: 'Social Media Dashboard',
    category: 'Analytics / Dashboard',
    image: socialDashboardImg,
    description:
      'Unified analytics for engagement, impressions, and follower growth across platforms. Includes time range filters, comparison views, and exportable reports.',
    tags: ['React', 'Recharts', 'Node API', 'JWT Auth', 'Export CSV'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p3',
    title: 'Task Manager App',
    category: 'Backend / API',
    image: taskManagerImg,
    description:
      'Workflow engine with projects, tasks, assignees, and activity logs. Offers webhooks, role-based access, and rate-limited endpoints with OpenAPI docs.',
    tags: ['Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'RBAC', 'OpenAPI'],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 'p4',
    title: 'E‑Commerce Platform',
    category: 'Web App / Commerce',
    image: ecommerceImg,
    description:
      'Headless storefront with product discovery, cart, checkout, and admin. Optimized for Core Web Vitals with server-side rendering and image CDN.',
    tags: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL', 'Tailwind'],
    liveUrl: '#',
    codeUrl: '#'
  }
]


