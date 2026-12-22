import { useRef, useState } from 'react'
import './FinDashGallery.css'

const images = [
  {
    src: '/projects/findash-architecture.svg',
    title: 'System architecture',
    alt: 'Node.js and DuckDB build a catalog from SEC filings. The notebook runs forecasts and Python locally. Next.js checks the revision before saving a page to PostgreSQL.',
  },
  {
    src: '/projects/findash-queue.svg',
    title: 'Background jobs',
    alt: 'The optional Spring Boot service commits a run and its outbox record together. An SQS worker checks for duplicate work and notifies the owner by WebSocket.',
  },
  {
    src: '/projects/findash-cache.svg',
    title: 'Filing cache',
    alt: 'Across three local tests with 50 concurrent requests, sharing a read per ticker reduced filing source reads from 17, 32 and 39 to one in each trial.',
  },
  {
    src: '/projects/findash.png',
    title: 'Research notebook',
    alt: 'Apple’s reported annual sales alongside a five-year forecast and adjustable growth and operating margin assumptions.',
  },
]

export default function FinDashGallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const current = images[index]

  function move(step: number) {
    setZoom(false)
    setIndex(i => (i + step + images.length) % images.length)
  }

  return <>
    <button type="button" className="fin-cover" aria-haspopup="dialog"
      aria-label={`Open FinDash gallery, ${images.length} images`}
      onClick={() => dialog.current?.showModal()}>
      <img src={images[0].src} alt={images[0].alt} width="1024" height="576" loading="lazy" />
      <span aria-hidden="true">
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="6" y="2" width="12" height="12" rx="2" /><path d="M2 6v10q0 2 2 2h10" />
        </svg>
        {images.length}
      </span>
    </button>
    <dialog ref={dialog} className="fin-viewer" aria-label="FinDash gallery"
      onClose={() => { setZoom(false); setIndex(0) }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <div className="fin-frame">
        <div className="fin-bar">
          <strong aria-live="polite" aria-atomic="true">{current.title} · {index + 1} / {images.length}</strong>
          <button type="button" aria-label="Close FinDash gallery" onClick={() => dialog.current?.close()}>
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 5l14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        <div className="fin-image" key={current.src}>
          <button type="button" aria-label={zoom ? 'Fit image' : 'Enlarge image'} aria-describedby="fin-slide"
            className={zoom ? 'zoomed' : undefined} onClick={() => setZoom(!zoom)}>
            <img id="fin-slide" src={current.src} alt={current.alt} loading="lazy" />
          </button>
        </div>
        <div className="fin-bar">
          <button type="button" onClick={() => move(-1)}><span aria-hidden="true">←</span> Previous</button>
          <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? 'Fit' : 'Zoom in'}</button>
          <button type="button" onClick={() => move(1)}>Next <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </dialog>
  </>
}
