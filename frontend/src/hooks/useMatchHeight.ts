import React from "react"

export const useMatchHeight = (dependencies: any[] = []) => {
  const sourceRef = React.useRef<HTMLDivElement>(null)
  const targetRef = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const updateHeight = () => {
      if (sourceRef.current && targetRef.current) {
        const sourceHeight = sourceRef.current.getBoundingClientRect().height
        targetRef.current.style.height = `${sourceHeight}px`
      }
    }

    updateHeight()

    const resizeObserver = new ResizeObserver(updateHeight)
    if (sourceRef.current) {
      resizeObserver.observe(sourceRef.current)
    }

    return () => resizeObserver.disconnect()
  }, dependencies)

  return { sourceRef, targetRef }
}