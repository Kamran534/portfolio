export default function SampleProjects() {
  const images = [
    '/src/assets/mockup/Gemini_Generated_Image_li8oscli8oscli8o.png',
    '/src/assets/mockup/Gemini_Generated_Image_a7obhba7obhba7ob.png',
    '/src/assets/mockup/Gemini_Generated_Image_cwadbqcwadbqcwad.png',
    '/src/assets/mockup/Gemini_Generated_Image_mxv4cmmxv4cmmxv4.png',
    '/src/assets/mockup/Gemini_Generated_Image_bqrckabqrckabqrc.png',
  ]
  return (
    <main className="portfolio-root">
      <div className="portfolio-container">
        <h1 className="portfolio-title">Sample Projects</h1>
        <div className="portfolio-grid">
          {images.map((src, i) => (
            <article className="project-card" key={i}>
              <div className="project-image-wrap">
                <img src={src} alt={`Project ${i+1}`} className="project-image" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}


