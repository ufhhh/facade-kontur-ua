import { ArrowLeft, ArrowRight, MoveHorizontal, ScanLine, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { categories, projects, type Project } from '../data/projects'
import { SiteImage } from './Layout'

function Comparison({ project, expanded = false }: { project: Project; expanded?: boolean }) {
  const sizes = expanded ? '(min-width: 990px) 450px, 45vw' : '(min-width: 1220px) 300px, (min-width: 720px) 25vw, 50vw'
  return (
    <div className="comparison">
      <div><SiteImage name={project.before.image} alt={project.before.alt} sizes={sizes} priority={expanded} /><span className="photo-tag">До</span></div>
      <div><SiteImage name={project.after.image} alt={project.after.alt} sizes={sizes} priority={expanded} /><span className="photo-tag after">Після</span></div>
      <span className="comparison-mark"><MoveHorizontal size={16} aria-hidden="true" /></span>
    </div>
  )
}

export function Gallery({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState<(typeof categories)[number] | 'Усі'>('Усі')
  const [selected, setSelected] = useState<string | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const available = category === 'Усі' ? projects : projects.filter((item) => item.category === category)
  const visible = compact && category === 'Усі' ? available.slice(0, 2) : available
  const activeIndex = visible.findIndex((item) => item.id === selected)
  const active = visible[activeIndex]

  function step(offset: number) {
    if (visible.length > 1 && activeIndex >= 0) setSelected(visible[(activeIndex + offset + visible.length) % visible.length].id)
  }

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Категорії робіт">
        {(['Усі', ...categories] as const).map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item === 'Усі' ? 'Усі роботи' : item}</button>)}
      </div>
      <div className="gallery-grid" key={category}>
        {visible.map((project) => (
          <article key={project.id} className="project-card">
            <button className="project-trigger" type="button" aria-label={`Збільшити: ${project.title}`} aria-haspopup="dialog" onClick={(event) => {
              trigger.current = event.currentTarget
              setSelected(project.id)
              dialog.current?.showModal()
            }}>
              <Comparison project={project} />
              <span className="project-expand"><ScanLine size={19} aria-hidden="true" /></span>
            </button>
            <div className="project-caption"><span>{project.category}{project.illustrative ? ' · Ілюстрація' : ''}</span><h3>{project.title}</h3></div>
          </article>
        ))}
        {!visible.length && <p className="project-empty">У цій категорії поки немає зображень.</p>}
      </div>
      <dialog ref={dialog} className="lightbox" aria-labelledby="lightbox-title" onClose={() => {
        setSelected(null)
        trigger.current?.focus()
      }} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }} onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
        <div className="lightbox-inner">
          <div className="lightbox-heading"><h2 id="lightbox-title" aria-live="polite">{active?.title ?? 'Перегляд зображень'}</h2><button className="icon-button" type="button" aria-label="Закрити перегляд" onClick={() => dialog.current?.close()} autoFocus><X aria-hidden="true" /></button></div>
          {active && <Comparison project={active} expanded />}
          {active && <div className="lightbox-controls"><span>{active.illustrative && 'Ілюстрація · '}{activeIndex + 1} / {visible.length}</span>{visible.length > 1 && <div><button className="icon-button" type="button" aria-label="Попереднє порівняння" onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button><button className="icon-button" type="button" aria-label="Наступне порівняння" onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button></div>}</div>}
        </div>
      </dialog>
    </>
  )
}
