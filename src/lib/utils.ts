import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format } from 'date-fns'
import { enUS, ja } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string, locale: string): string {
  const date = new Date(dateString)
  const dateFnsLocale = locale === 'ja' ? ja : enUS
  return format(date, locale === 'ja' ? 'yyyy年M月d日' : 'MMMM d, yyyy', {
    locale: dateFnsLocale,
  })
}
