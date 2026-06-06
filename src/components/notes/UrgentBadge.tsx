import { AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UrgentBadgeProps {
  show: boolean
  className?: string
}

export function UrgentBadge({ show, className }: UrgentBadgeProps) {
  if (!show) return null

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
        'animate-pulse',
        className
      )}
    >
      <AlertTriangle className="w-3 h-3" />
      <span>紧急</span>
    </span>
  )
}