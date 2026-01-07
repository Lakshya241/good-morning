"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { FormInputField } from "@/components/form-input-field"

interface FormData {
  name: string
  phone: string
  email: string
}

interface FormFieldsContainerProps {
  formData: FormData
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: (e: React.FormEvent) => void
  submitted: boolean
}

export function FormFieldsContainer({ formData, onChange, onSubmit, submitted }: FormFieldsContainerProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 sm:space-y-6">
      <FormInputField
        id="name"
        label="Full Name"
        name="name"
        type="text"
        placeholder="Enter your full name"
        value={formData.name}
        onChange={onChange}
        delay={0}
      />

      <FormInputField
        id="phone"
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="Enter your phone number"
        value={formData.phone}
        onChange={onChange}
        delay={100}
      />

      <FormInputField
        id="email"
        label="Email Address"
        name="email"
        type="email"
        placeholder="Enter your email address"
        value={formData.email}
        onChange={onChange}
        delay={200}
      />

      <Button
        type="submit"
        className="w-full h-10 sm:h-12 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 hover:from-amber-600 hover:via-orange-600 hover:to-yellow-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105 dark:from-amber-600 dark:via-orange-600 dark:to-yellow-600 dark:hover:from-amber-700 dark:hover:via-orange-700 dark:hover:to-yellow-700 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 text-sm sm:text-base"
      >
        {submitted ? "✓ Submitted Successfully!" : "Submit Now"}
      </Button>

      {submitted && (
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-2 border-green-200 dark:border-green-600/30 rounded-xl text-green-700 dark:text-green-300 text-center font-semibold animate-pulse text-xs sm:text-sm">
          Thank you for your information! We'll be in touch soon.
        </div>
      )}
    </form>
  )
}
