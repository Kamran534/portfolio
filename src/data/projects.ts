import deepfakeImg from '../assets/projects/deepfake detection system.png'
import weatherAppImg from '../assets/projects/weather app.png'
import socialDashboardImg from '../assets/projects/social media dashboard.png'
import taskManagerImg from '../assets/projects/task manager app.png'
import ecommerceImg from '../assets/projects/ecommerce.png'
import leetcode_package from '../assets/projects/leetcode profile package.png'
import genioAIImg from '../assets/projects/geniAI.png'
import videoToTextImg from '../assets/projects/video to text generator.png'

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
    id: 'video-to-text',
    title: 'Video to Text Generator',
    category: 'CLI / Docker / AI',
    image: videoToTextImg,
    description:
      'A Docker-based solution for converting video files to text using OpenAI\'s Whisper model. Features containerized environment, high-quality speech recognition, and progress tracking.',
    tags: ['Docker', 'OpenAI Whisper', 'CLI', 'Python', 'FFmpeg'],
    codeUrl: 'https://github.com/Kamran534/video_to_text_generator'
  },
  {
    id: 'genio',
    title: 'GenioAI - AI Tools Platform',
    category: 'Web App / AI Platform',
    image: genioAIImg,
    description:
      'A modern, responsive landing page for an AI tools platform built with React, TypeScript, and Vite. Features AI-powered tools showcase, pricing plans, testimonials, and newsletter subscription.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Responsive Design'],
    liveUrl: 'https://genio-ai-pi.vercel.app/',
    codeUrl: 'https://github.com/Kamran534/genioAI'
  },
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
  ,
  {
    id: 'p5',
    title: 'LeetCode User API (NPM + CLI)',
    category: 'Open Source / NPM Package',
    image: leetcode_package,
    description:
      'Node.js package and CLI to fetch LeetCode user profiles: ranking, reputation, solved counts, and avatar — with simple API and robust error handling.',
    tags: ['npm', 'package', 'cli', 'open source', 'Node.js'],
    liveUrl: 'https://www.npmjs.com/package/leetcode-user-api',
    codeUrl: 'https://github.com/Kamran534/leetcode_profile_api'
  }
]


