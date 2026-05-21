import { useEffect } from 'react'

export default function BuggyModal({ title, children, open, onClose }) {
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    if (open) {
      window.addEventListener(
        'keydown',
        closeOnEscape
      )
    }
    return () => {
      window.removeEventListener(
        'keydown',
        closeOnEscape
      )
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      {/* BUG: clicking inside modal also closes it because propagation is not stopped */}
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
        <button aria-label="Close dialog" className="modal-close" onClick={onClose}>x</button>
        <h2 className="font-bold shrink-0 mb-2" style={{ fontSize: '20px', color: 'hsl(va (--color-text-primary))', lineHeight: 1.1 }}>{title}</h2>
        {children}
      </section>
    </div>
  )
}
