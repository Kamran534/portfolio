import type { Project } from '../data/projects'

// Only the links a project really has. A project without any gets no buttons.
export default function ProjectLinks({ project }: { project: Project }) {
  const { liveUrl, codeUrl, downloadUrl } = project
  if (!liveUrl && !codeUrl && !downloadUrl) return null
  const liveLabel = liveUrl?.includes('npmjs.com') ? 'NPM' : 'Live'
  return (
    <div className="project-actions">
      {downloadUrl && <a href={downloadUrl} className="btn btn-gradient btn-sm btn-glow" target="_blank" rel="noreferrer">Download</a>}
      {liveUrl && <a href={liveUrl} className="btn btn-gradient btn-sm btn-glow" target="_blank" rel="noreferrer">{liveLabel}</a>}
      {codeUrl && <a href={codeUrl} className="btn btn-outline btn-sm btn-glow-green" target="_blank" rel="noreferrer">GitHub</a>}
    </div>
  )
}
