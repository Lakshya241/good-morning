interface RayBurstProps {
  isActive: boolean
}

export function RayBurst({ isActive }: RayBurstProps) {
  if (!isActive) return null

  return (
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 bg-gradient-to-r from-yellow-400 to-transparent origin-left"
          style={{
            height: "2px",
            transform: `translate(-50%, -50%) rotate(${i * 30}deg)`,
            animation: `releaseRays 0.8s ease-out forwards`,
            animationDelay: `${i * 30}ms`,
          }}
        />
      ))}
    </div>
  )
}
