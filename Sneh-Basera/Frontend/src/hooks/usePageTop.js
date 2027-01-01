import { useEffect } from 'react'

export function usePageTop() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [])
}
