"use client"

import { Button } from "@/components/ui/button"

interface ContinueButtonProps {
  onClick: () => void
}

export function ContinueButton({ onClick }: ContinueButtonProps) {
  return (
    <div className="text-center py-4 sm:py-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">Let's Get Started!</h2>
      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4 sm:mb-6">
        Click continue to share your details with us
      </p>
      <Button
        type="button"
        onClick={onClick}
        className="relative w-full h-10 sm:h-12 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 hover:from-amber-600 hover:via-orange-600 hover:to-yellow-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105 dark:from-amber-600 dark:via-orange-600 dark:to-yellow-600 dark:hover:from-amber-700 dark:hover:via-orange-700 dark:hover:to-yellow-700 overflow-hidden text-sm sm:text-base"
      >
        Continue
      </Button>
    </div>
  )
}
