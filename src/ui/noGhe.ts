import { useEffect, useState } from "react"

const STORAGE_KEY = "edu-typing:no-ghe"

const read = (): boolean => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1"
  } catch {
    // Blocked storage: the switch works until the page reloads.
    return false
  }
}

const write = (on: boolean): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, on ? "1" : "0")
  } catch {
    // Same as above.
  }
}

/**
 * The "no «ґ» key on my keyboard" switch, kept in the browser for all lessons and tests. The first render is false,
 * the stored value comes in an effect: the same markup on the server and in the browser (SSR).
 */
export const useNoGhe = () => {
  const [on, setOn] = useState(false)
  useEffect(() => setOn(read()), [])
  const set = (next: boolean) => {
    write(next)
    setOn(next)
  }
  return [on, set] as const
}
