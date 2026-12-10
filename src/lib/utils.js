import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// shadcn/ui helper: class names merge kore (tailwind conflict solve kore)
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
