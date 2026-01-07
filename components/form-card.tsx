"use client"

import type React from "react"

import { RayBurst } from "@/components/ray-burst"
import { ContinueButton } from "@/components/continue-button"
import { FormFieldsContainer } from "@/components/form-fields-container"

interface FormData {
  name: string
  phone: string
  email: string
}

interface FormCardProps {
  formData: FormData
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: (e: React.FormEvent) => void
  onContinue: () => void
  submitted: boolean
  showFormFields: boolean
  releaseRays: boolean
}

export function FormCard({
  formData,
  onChange,
  onSubmit,
  onContinue,
  submitted,
  showFormFields,
  releaseRays,
}: FormCardProps) {
  return (
    <div className="relative group">
      {/* Glow background */}
      <div className="absolute -inset-1 bg-gradient-to-r from-yellow-300 via-orange-300 to-amber-300 rounded-3xl opacity-20 group-hover:opacity-40 transition duration-300 blur-xl dark:from-yellow-400 dark:via-orange-400 dark:to-amber-400 dark:opacity-10 dark:group-hover:opacity-20"></div>

      <RayBurst isActive={releaseRays} />

      {/* Form container */}
      <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl hover:shadow-3xl transition duration-300 border border-white/50 dark:border-slate-700/50">
        <div className="space-y-4 sm:space-y-6">
          {!showFormFields ? (
            <ContinueButton onClick={onContinue} />
          ) : (
            <FormFieldsContainer formData={formData} onChange={onChange} onSubmit={onSubmit} submitted={submitted} />
          )}
        </div>
      </div>
    </div>
  )
}
