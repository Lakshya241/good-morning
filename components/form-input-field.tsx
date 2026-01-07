"use client"

import type React from "react"

import { Input } from "@/components/ui/input"

interface FormInputFieldProps {
  id: string
  label: string
  name: string
  type: string
  placeholder: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  delay?: number
}

export function FormInputField({
  id,
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required = true,
  delay = 0,
}: FormInputFieldProps) {
  return (
    <div
      className="space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ animationDelay: `${delay}ms` }}
    >
      <label htmlFor={id} className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200">
        {label}
      </label>
      <Input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="h-10 sm:h-12 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-slate-700 dark:to-slate-700 border-2 border-orange-200 dark:border-orange-600/30 focus:border-orange-400 dark:focus:border-orange-500 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 transition duration-200 text-sm"
      />
    </div>
  )
}
