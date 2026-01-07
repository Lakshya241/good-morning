interface FormHeaderProps {
  isMobile: boolean
}

export function FormHeader({ isMobile }: FormHeaderProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="inline-block">
        <span className="text-xs sm:text-sm font-semibold text-amber-600 dark:text-amber-400 tracking-widest uppercase">
          Welcome to a New Day
        </span>
      </div>
      <h1
        className={`font-bold bg-gradient-to-r from-amber-900 via-orange-700 to-yellow-600 dark:from-yellow-200 dark:via-orange-100 dark:to-amber-100 bg-clip-text text-transparent leading-tight ${
          isMobile ? "text-3xl sm:text-4xl" : "text-5xl lg:text-6xl"
        }`}
      >
        Good Morning
      </h1>
      <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
        Start your journey with us. Share your information and let's create something beautiful together.
      </p>
    </div>
  )
}
