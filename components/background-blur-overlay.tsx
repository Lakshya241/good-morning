interface BackgroundBlurOverlayProps {
  isActive: boolean
}

export function BackgroundBlurOverlay({ isActive }: BackgroundBlurOverlayProps) {
  return (
    <div
      className="absolute inset-0 pointer-events-none transition-opacity duration-500"
      style={{
        backdropFilter: isActive ? "blur(8px)" : "blur(0px)",
        opacity: isActive ? 1 : 0,
      }}
    />
  )
}
