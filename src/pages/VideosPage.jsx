const videos = [
  { id: 'cwyn8rPTFc8', title: 'Everest SMP — The Journey So Far' },
  { id: '6gpn16FqGQ8', title: 'Latest Minecraft Adventure' },
]

export default function VideosPage() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-header">
          <h1>Latest <span className="accent">Videos</span></h1>
          <p className="page-subtitle">Adventures from the Everest SMP world</p>
        </div>

        <div className="videos-embed-grid">
          {videos.map((v, i) => (
            <div className="video-embed-card glass" key={i}>
              <h3>{v.title}</h3>
              <div className="video-embed">
                <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${v.id}`} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <a href="https://youtube.com/@brineajay" target="_blank" className="btn btn-youtube btn-lg" rel="noreferrer">
            <i className="fab fa-youtube"></i> Watch All on YouTube
          </a>
        </div>
      </div>
    </section>
  )
}
