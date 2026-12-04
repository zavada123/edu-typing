import { useEffect, useState } from "react"

/** Events that carry the state of the modifier keys. A mouse move shows Caps Lock before the first key. */
const EVENTS = ["keydown", "keyup", "pointerdown", "pointermove"] as const

/**
 * True while Caps Lock is on. The browser tells the state only with a key or mouse event, so the hook is false until
 * the first one. Keys the trainer sends to itself (keepFocus.ts) carry no modifier state and are skipped.
 */
export const useCapsLock = (): boolean => {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const read = (e: Event) => {
      if (e.isTrusted && (e instanceof KeyboardEvent || e instanceof MouseEvent)) setOn(e.getModifierState("CapsLock"))
    }
    for (const name of EVENTS) window.addEventListener(name, read, true)
    return () => {
      for (const name of EVENTS) window.removeEventListener(name, read, true)
    }
  }, [])
  return on
}

/** The letter in the other case: what the key gives with Caps Lock on. */
export const otherCase = (c: string): string => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())

export const CAPS_LOCK_WARNING = "Увімкнено [k]Caps Lock[/k]: літери друкуються великими. Натисни [k]Caps Lock[/k], щоб вимкнути."
