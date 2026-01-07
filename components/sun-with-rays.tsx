export function SunWithRays() {
  return (
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 pointer-events-none z-20 transition-all duration-500">
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 bg-gradient-to-t from-yellow-400 to-transparent"
            style={{
              width: "4px",
              height: "80px",
              sm: "100px",
              md: "96px",
              transform: `translateY(-50%) rotate(${i * 30}deg)`,
              opacity: 0.7,
            }}
          />
        ))}

        {/* Main sun circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-b from-yellow-300 via-yellow-400 to-orange-400 rounded-full shadow-2xl" />

        {/* Sun shine highlight */}
        <div className="absolute top-1/4 left-1/4 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full opacity-40 blur-lg" />
      </div>
    </div>
  )
}
