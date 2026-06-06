import { useEffect } from 'react'

interface KeyboardShortcut {
  key: string
  ctrl?: boolean
  shift?: boolean
  alt?: boolean
  meta?: boolean
  handler: (e: KeyboardEvent) => void
}

export function useKeyboardShortcuts(shortcuts: KeyboardShortcut[]): void {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const isCtrl = shortcut.ctrl ? e.ctrlKey : false
        const isShift = shortcut.shift ? e.shiftKey : false
        const isAlt = shortcut.alt ? e.altKey : false
        const isMeta = shortcut.meta ? e.metaKey : false
        
        const matchesKey = e.key.toLowerCase() === shortcut.key.toLowerCase()
        const matchesModifiers = 
          (!shortcut.ctrl || isCtrl) &&
          (!shortcut.shift || isShift) &&
          (!shortcut.alt || isAlt) &&
          (!shortcut.meta || isMeta)
        
        if (matchesKey && matchesModifiers) {
          e.preventDefault()
          shortcut.handler(e)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shortcuts])
}
