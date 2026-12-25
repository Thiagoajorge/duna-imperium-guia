import { useEffect, useRef } from 'react'
import { assetUrl } from '../utils/assetUrl'

export interface BoardZoomDialogProps {
  open: boolean
  boardImage: string
  onClose: () => void
}

export function BoardZoomDialog({ open, boardImage, onClose }: BoardZoomDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Progressive fallback for browsers lacking <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }

    let pressedOutside = false
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close()
      }
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      id="board-zoom-dialog"
      className="board-zoom-dialog"
      aria-labelledby="board-zoom-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-header">
        <h2 id="board-zoom-title">Tabuleiro Oficial de Duna: Imperium (Jogo Base)</h2>
        <form
          method="dialog"
          onSubmit={(e) => {
            e.preventDefault()
            dialogRef.current?.close()
          }}
        >
          <button
            type="submit"
            className="btn"
            autoFocus
            onClick={() => dialogRef.current?.close()}
          >
            Fechar
          </button>
        </form>
      </div>
      <div className="dialog-body">
        <img
          src={assetUrl(boardImage)}
          alt="Tabuleiro completo oficial da Galápagos em alta resolução mostrando os 22 espaços e trilhas de Influência e Combate"
          width={1400}
          height={1400}
          fetchPriority="low"
          className="dialog-board-img"
        />
      </div>
    </dialog>
  )
}
