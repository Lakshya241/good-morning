"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { SunWithRays } from "@/components/sun-with-rays"
import { BackgroundBlurOverlay } from "@/components/background-blur-overlay"
import { BackgroundDecorations } from "@/components/background-decorations"
import { FormHeader } from "@/components/form-header"
import { FormCard } from "@/components/form-card"

export default function GoodMorningPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [showFormFields, setShowFormFields] = useState(false)
  const [releaseRays, setReleaseRays] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleContinue = () => {
    setReleaseRays(true)
    setTimeout(() => {
      setShowFormFields(true)
      setReleaseRays(false)
    }, 600)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    console.log("Form submitted:", formData)
    setTimeout(() => {
      setFormData({ name: "", phone: "", email: "" })
      setSubmitted(false)
      setShowFormFields(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative transition-all duration-500">
      <BackgroundBlurOverlay isActive={showFormFields} />
      <SunWithRays />
      <BackgroundDecorations />

      <div
        className={`relative z-30 transition-all duration-500 w-full max-w-lg ${showFormFields ? "scale-100" : "scale-95"}`}
      >
        <div className="w-full">
          <div className="space-y-6 sm:space-y-8">
            <FormHeader isMobile={isMobile} />

            <FormCard
              formData={formData}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onContinue={handleContinue}
              submitted={submitted}
              showFormFields={showFormFields}
              releaseRays={releaseRays}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
